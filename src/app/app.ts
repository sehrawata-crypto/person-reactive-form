import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Person } from './person/person';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Person],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('person-reactive-form');
}