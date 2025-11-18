// src/app/components/activities/activities.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="row">
      <div class="col-12">
        <div class="card border-0 shadow-sm">
          <div class="card-body text-center py-5">
            <i class="fas fa-chart-line fa-3x text-muted mb-3"></i>
            <h4 class="text-muted">Módulo de Actividades</h4>
            <p class="text-muted">Próximamente: Seguimiento de actividades comerciales</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ActivitiesComponent {}