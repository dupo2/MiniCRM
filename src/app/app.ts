import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompanyFormComponent } from './components/companies/company-form/company-form.component';
import { CompanyListComponent } from './components/companies/company-list/company-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CompanyFormComponent, CompanyListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'MiniCRM';
}
