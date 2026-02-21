import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  getTasks() {
    return this.http.get(`${this.apiUrl}/tasks`);
  }
  createTask(data: any) {
    return this.http.post(`${this.apiUrl}/tasks`, data);
  }
  deleteTask(id: number) {
    return this.http.delete(`${this.apiUrl}/tasks/${id}`);
  }
  updateTask(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/tasks/${id}`, data);
  }
}
