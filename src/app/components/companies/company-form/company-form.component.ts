import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../../services/company.service';

@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.css']
})
export class CompanyFormComponent {
  companyForm: FormGroup;
  isLoading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private companyService: CompanyService) {
    this.companyForm = this.fb.group({
      companyName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
      companyCode: ['', [Validators.pattern('^[0-9]*$')]],
      vatCode: ['', [Validators.pattern('^(LT)?[0-9]*$')]],
      address: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern('^\\+370[0-9]{8}$')]],
    });
  }

  onSubmit(): void {
    if (this.companyForm.valid) {
      this.isLoading = true;
      this.successMessage = null;
      this.errorMessage = null;

      this.companyService.addCompany(this.companyForm.value).subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'Įmonė sėkmingai išsaugota!';
          this.companyForm.reset();
          
          // Paslepiame sėkmės žinutę po 3 sekundžių
          setTimeout(() => this.successMessage = null, 3000);
        },
        error: (error) => {
          console.error(error);
          this.isLoading = false;
          this.errorMessage = 'Nepavyko išsaugoti duomenų. Patikrinkite interneto ryšį arba DB nustatymus.';
        }
      });
    } else {
      this.companyForm.markAllAsTouched();
    }
  }
}