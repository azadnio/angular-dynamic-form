import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Form } from './form/form';

@Component({
  selector: 'app-root',
  imports: [Form],
  standalone: true,
  template: `

    <main class="container m-auto my-5 p-4 h-full">
      <h1 class="text-center mb-4 text-primary fw-bold text-4xl">
        {{ title() }}
      </h1>
      <app-form/>
    </main>
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('Angular Dynamic Form');
}
