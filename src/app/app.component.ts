import { CommonModule } from '@angular/common';

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const todos = [
  { id: 1, title: 'Learn Angular', completed: true },
  { id: 2, title: 'Learn JS', completed: false },
  { id: 3, title: 'Learn React', completed: false },
  { id: 4, title: 'Learn Vue', completed: true },
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'my-app';
  todos = todos;
}
