import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../../services/company.service';
import { Company } from '../../../models/company.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './company-list.component.html',
  styleUrls: ['./company-list.component.css']
})
export class CompanyListComponent implements OnInit, OnDestroy {
  companies: Company[] = [];
  isLoading = false;
  error: string | null = null;
  private updateSub: Subscription | undefined;

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.fetchCompanies();

    // Prenumeruojame atnaujinimus (kai formoje sukuriama nauja įmonė)
    this.updateSub = this.companyService.companiesUpdated$.subscribe(() => {
      this.fetchCompanies();
    });
  }

  fetchCompanies() {
    this.isLoading = true;
    this.companyService.getCompanies().subscribe({
      next: (data) => {
        this.companies = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Nepavyko užkrauti įmonių sąrašo.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.updateSub) {
      this.updateSub.unsubscribe();
    }
  }
}