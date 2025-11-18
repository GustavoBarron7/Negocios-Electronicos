// src/app/components/deals/deals.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="row">
      <div class="col-12">
        <div class="card border-0 shadow-sm">
          <div class="card-body text-center py-5">
            <i class="fas fa-handshake fa-3x text-muted mb-3"></i>
            <h4 class="text-muted">Módulo de Oportunidades</h4>
            <p class="text-muted">Próximamente: Gestión de oportunidades de venta</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DealsComponent {}