import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SchedulerComponent } from './scheduler/scheduler.component';

@Component({
  selector: 'app-root',
  imports: [SchedulerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
