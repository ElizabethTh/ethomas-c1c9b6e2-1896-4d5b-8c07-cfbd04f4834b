import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
})
export class TasksComponent implements OnInit {
  private taskService = inject(TaskService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  selectedCategory = 'All';
  userRole = localStorage.getItem('role');
  editingTaskId: number | null = null;
  editTask: any = {};
  newTask = {
    title: '',
    description: '',
    category: 'Work',
  };

  tasks: any[] = [];

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (data: any) => {
        this.tasks = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  createTask() {
    this.taskService.createTask(this.newTask).subscribe(() => {
      this.newTask = {
        title: '',
        description: '',
        category: 'Work',
      };

      this.loadTasks();
    });
  }
  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }
  startEdit(task: any) {
    this.editingTaskId = task.id;
    this.editTask = { ...task };
  }

  saveEdit() {
    this.taskService
      .updateTask(this.editingTaskId!, this.editTask)
      .subscribe(() => {
        this.editingTaskId = null;
        this.loadTasks();
      });
  }
  get filteredTasks() {
    if (this.selectedCategory === 'All') {
      return this.tasks;
    }

    return this.tasks.filter((t) => t.category === this.selectedCategory);
  }
  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
