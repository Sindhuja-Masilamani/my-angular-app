import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteNav } from "./Components/site-nav/site-nav";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, SiteNav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
