// src/app/app.ts
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent implements OnInit {
  title = 'proyect1';
  isLoading = true;

  ngOnInit() {
    // Simular tiempo de carga
    setTimeout(() => {
      this.isLoading = false;
    }, 100);
  }
}