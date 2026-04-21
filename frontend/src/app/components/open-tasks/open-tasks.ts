import { Component, input, output, signal } from "@angular/core";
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
    selector: "app-open-tasks",
    imports: [CdkDropList, CdkDrag, TaskComponent],
    templateUrl: "./open-tasks.html",
    styleUrl: "./open-tasks.scss",
})
export class OpenTasks {
    openTasks = input<Task[]>([]);

    move = output<CdkDragDrop<Task[]>>();

    drop(event: CdkDragDrop<Task[]>) {
        this.move.emit(event);
    }
}
