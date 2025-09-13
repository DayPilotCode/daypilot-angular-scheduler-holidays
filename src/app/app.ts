import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CommonModule} from '@angular/common';
import {SchedulerComponent} from './scheduler/scheduler.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, SchedulerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
