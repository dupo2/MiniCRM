import { Component } from '@angular/core';
import { CompanyFormComponent } from './company-form/company-form.component';
import { CompanyListComponent } from './company-list/company-list.component';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CompanyFormComponent, CompanyListComponent],
  template: `
    <div class="container">
      <app-company-form></app-company-form>
      <app-company-list></app-company-list>
    </div>
  `
})
export class CompaniesComponent {}