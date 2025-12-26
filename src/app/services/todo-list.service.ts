import { Injectable } from '@angular/core';
import { MockTodoItems } from './mock-data'; 
import { TodoItem } from '../model/todo-item';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TodoItemDTO } from '../model/todo-item-dto';

@Injectable({
  providedIn: 'root'
})
export class TodoListService {
  private todoItems: TodoItem[] = MockTodoItems;
  private baseUrl = 'http://localhost:5138/'

  // constructor() { }//没有输入，可以不写
  constructor(private httpClient : HttpClient){}

  getTodoList(): Observable<TodoItemDTO[]>{
    return this.httpClient.get<TodoItemDTO[]>(`${this.baseUrl}api/Todo/getWorkTasks`);
  }
}
