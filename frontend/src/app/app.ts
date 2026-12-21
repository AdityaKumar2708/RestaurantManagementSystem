import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './layout/side-nav/side-nav';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SideNav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  sidebarOpen = true;
}
