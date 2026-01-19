import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentCard } from './student-card/student-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StudentCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
}
