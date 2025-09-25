import { Injectable } from '@angular/core';
import { type AddTaskData } from './task/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Learn angular',
      summary:
        'Learn all the basics and advanced features of angular to make it realtime',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u2',
      title: 'Learn angular basics',
      summary: 'Learn all the basics of angular to make it realtime',
      dueDate: '2025-12-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Learn angular advanced',
      summary: 'Learn all the advanced features of angular to make it realtime',
      dueDate: '2025-12-31',
    },
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks');

    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTasks(newTaskdata: AddTaskData, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      userId: userId,
      title: newTaskdata.title,
      summary: newTaskdata.summary,
      dueDate: newTaskdata.dueDate,
    });
    this.saveTasks();
  }

  completeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
