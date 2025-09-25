import { Component, Input } from '@angular/core';
import { type Task } from './task.model';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  @Input({ required: true }) task!: Task;

  constructor(private tasksService: TaskService) {}

  onCompleteTask() {
    this.tasksService.completeTask(this.task.id);
  }
}
