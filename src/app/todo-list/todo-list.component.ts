import { Component, OnInit } from '@angular/core';
import { TodoItem } from '../model/todo-item';
import { MockTodoItems } from '../services/mock-data';
import { TodoListService } from '../services/todo-list.service';
import { TodoItemDTO } from '../model/todo-item-dto';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss'
})
export class TodoListComponent implements OnInit {
  todoItems : TodoItemDTO[] = [];

  constructor(private todolistService : TodoListService){
  }
  // todolistService = undefine;
  // constructor(){
  //   this.todolistService = TodoListService;
  // }


  ngOnInit(): void {
    // this.todoItems = this.todolistService.getTodoList();
    this.todolistService.getTodoList().subscribe(
      (todoItems : TodoItemDTO[])=>{
        this.todoItems = todoItems;
      }
    );
  }
}
