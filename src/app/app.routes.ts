import { Routes } from '@angular/router';
import { ToDoAppComponent } from './components/to-do-app/to-do-app';

export const routes: Routes = [

  {
    path: '',
    component: ToDoAppComponent
  },

  {
    path: 'todo',
    component: ToDoAppComponent
  }

];