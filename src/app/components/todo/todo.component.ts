import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../types/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.scss',
})
export class TodoComponent {
  @Input() todo!: Todo;

  editing = false;
}
