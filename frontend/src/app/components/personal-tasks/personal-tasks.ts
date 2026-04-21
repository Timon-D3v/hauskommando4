import { Component, input, output } from "@angular/core";
import {
    CdkDrag,
    CdkDragDrop,
    CdkDropList,
    moveItemInArray,
    transferArrayItem,
} from "@angular/cdk/drag-drop";
import { Task } from "../../..";
import { Task as TaskComponent } from "../task/task";

@Component({
    selector: "app-personal-tasks",
    imports: [CdkDropList, CdkDrag, TaskComponent],
    templateUrl: "./personal-tasks.html",
    styleUrl: "./personal-tasks.scss",
})
export class PersonalTasks {
    username = input.required<string>();
    userTasks = input<Task[]>([]);
    isActiveUser = input(false);

    move = output<CdkDragDrop<Task[]>>();
    dropToUser = output<CdkDragDrop<Task[]>>();

    drop(event: CdkDragDrop<Task[]>) {
        if (event.previousContainer === event.container) {
            this.move.emit(event);
        } else {
            this.dropToUser.emit(event);
        }
    }
}
