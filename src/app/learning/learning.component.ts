import { Component } from '@angular/core';

@Component({
  selector: 'app-learning',
  templateUrl: './learning.component.html'
})
export class LearningComponent {
  // Properties for testing
  title = 'Learning Jasmine';
  count = 0;
  isActive = false;
  items: string[] = [];
  user = { name: 'John', age: 25 };

  // Simple function - returns concatenated string
  greet(name: string): string {
    return `Hello, ${name}!`;
  }

  // Function with calculation
  add(a: number, b: number): number {
    return a + b;
  }

  // Function that modifies state
  increment(): void {
    this.count++;
  }

  // Function that toggles boolean
  toggle(): void {
    this.isActive = !this.isActive;
  }

  // Function that adds item to array
  addItem(item: string): void {
    this.items.push(item);
  }

  // Function that removes item from array
  removeItem(item: string): void {
    const index = this.items.indexOf(item);
    if (index > -1) {
      this.items.splice(index, 1);
    }
  }

  // Function that returns object
  getUser(): { name: string; age: number } {
    return this.user;
  }

  // Async simulation (returns promise)
  fetchData(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => resolve('Data loaded'), 100);
    });
  }
}
