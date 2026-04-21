import { Component, inject, OnInit, signal } from "@angular/core";
import { OpenTasks } from "../components/open-tasks/open-tasks";
import { PersonalTasks } from "../components/personal-tasks/personal-tasks";
import {
    CdkDragDrop,
    moveItemInArray,
    transferArrayItem,
} from "@angular/cdk/drag-drop";
import { AuthService } from "../services/auth-service";
import { TaskService } from "../services/task-service";
import { Task } from "../..";

@Component({
    selector: "app-home",
    imports: [OpenTasks, PersonalTasks],
    templateUrl: "./home.html",
    styleUrl: "./home.scss",
})
export class Home implements OnInit {
    users = signal<string[]>([]);
    activeUser = signal<string | null>(null);
    activeUserTasks = signal<Task[]>([]);

    openTasks = signal<Task[]>([]);

    userTasks: Record<string, Task[]> = {};

    private authService = inject(AuthService);
    private taskService = inject(TaskService);

    ngOnInit(): void {
        this.activeUser.set(this.authService.getActiveUser());

        if (this.activeUser()) {
            this.activeUserTasks.set(
                this.taskService.getTasksForUser(this.activeUser()!),
            );
        }

        this.users.set(this.authService.getAllUsers());
        this.openTasks.set(this.taskService.getOpenTasks());

        for (const user of this.users()) {
            this.userTasks[user] = this.taskService.getTasksForUser(user);
        }
    }

    getTaskForUser(user: string): Task[] {
        return this.taskService.getTasksForUser(user);
    }

    dropToUser(event: CdkDragDrop<Task[]>) {
        transferArrayItem(
            this.openTasks(),
            this.activeUserTasks(),
            event.previousIndex,
            event.currentIndex,
        );
    }

    moveUserTasks(event: CdkDragDrop<Task[]>) {
        moveItemInArray(
            this.activeUserTasks(),
            event.previousIndex,
            event.currentIndex,
        );
    }

    moveOpenTasks(event: CdkDragDrop<Task[]>) {
        moveItemInArray(
            this.openTasks(),
            event.previousIndex,
            event.currentIndex,
        );
    }
}
