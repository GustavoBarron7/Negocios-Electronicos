// src/app/components/crm-dashboard/crm-dashboard.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompaniesComponent } from '../companies/companies';
import { SellersComponent } from '../sellers/sellers';
import { DealsComponent } from '../deals/deals';
import { ActivitiesComponent } from '../activities/activities';

@Component({
  selector: 'app-crm-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    CompaniesComponent, 
    SellersComponent, 
    DealsComponent, 
    ActivitiesComponent
  ],
  templateUrl: './crm-dashboard.html',
  styleUrls: ['./crm-dashboard.css']
})
export class CrmDashboardComponent {
  activeTab: string = 'companies';

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}