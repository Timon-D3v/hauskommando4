import { Component, input } from "@angular/core";
import { Task as TaskType } from "../../..";

@Component({
    selector: "app-task",
    imports: [],
    templateUrl: "./task.html",
    styleUrl: "./task.scss",
})
export class Task {
    task = input.required<TaskType>();
}
