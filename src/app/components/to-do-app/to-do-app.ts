import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'app-to-do-app',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass],
  templateUrl: './to-do-app.html',
  styleUrls: ['./to-do-app.css']
})
export class ToDoAppComponent implements OnInit {

  newItem: ToDoItemModel = new ToDoItemModel();
  todoList: ToDoItemModel[] = [];

  ngOnInit(): void {

    const saved = localStorage.getItem('todoList');

    if (saved) {
      this.todoList = JSON.parse(saved);
    }

  }

  addTodoItem() {

    if (!this.newItem.todoItem.trim()) return;

    this.newItem.todoItemId = Date.now();
    this.newItem.createdDate = new Date();

    this.todoList.unshift({ ...this.newItem });

    localStorage.setItem('todoList', JSON.stringify(this.todoList));

    this.newItem = new ToDoItemModel();
  }

  deleteItem(id: number) {

    this.todoList = this.todoList.filter(x => x.todoItemId !== id);

    localStorage.setItem('todoList', JSON.stringify(this.todoList));
  }

  toggleStatus(item: ToDoItemModel) {

    if (item.status === 'Pending')
      item.status = 'Completed';
    else
      item.status = 'Pending';

    localStorage.setItem('todoList', JSON.stringify(this.todoList));
  }

}

export class ToDoItemModel {

  todoItem: string = '';
  createdDate!: Date;
  status: string = 'Pending';
  todoItemId: number = 0;

}