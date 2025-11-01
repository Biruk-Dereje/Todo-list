import { Component, signal, effect, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly todos = signal<Todo[]>([]);
  protected readonly filter = signal<FilterType>('all');
  protected newTodoText = '';

  constructor() {
    // Load todos from localStorage on init
    this.loadTodos();

    // Save todos to localStorage whenever they change
    effect(() => {
      const todos = this.todos();
      if (todos.length >= 0) {
        localStorage.setItem('todos', JSON.stringify(todos));
      }
    });
  }

  protected loadTodos(): void {
    const stored = localStorage.getItem('todos');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        const todos = parsed.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
        this.todos.set(todos);
      } catch (e) {
        console.error('Error loading todos:', e);
      }
    }
  }

  protected addTodo(): void {
    const text = this.newTodoText.trim();
    if (!text) return;

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date()
    };

    this.todos.update(todos => [...todos, newTodo]);
    this.newTodoText = '';
  }

  protected toggleTodo(id: number): void {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  protected deleteTodo(id: number): void {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }

  protected setFilter(filter: FilterType): void {
    this.filter.set(filter);
  }

  protected readonly filteredTodos = computed(() => {
    const todos = this.todos();
    const filter = this.filter();

    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  });

  protected readonly activeCount = computed(() => {
    return this.todos().filter(todo => !todo.completed).length;
  });

  protected readonly hasCompletedTodos = computed(() => {
    return this.todos().some(todo => todo.completed);
  });

  protected clearCompleted(): void {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
  }
}
