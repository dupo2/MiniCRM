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
      console.log('Formos duomenys:', this.companyForm.value);
      // Ateityje čia kviesime companyService, kad išsaugotume duomenis
    } else {
      this.companyForm.markAllAsTouched();
    }
  }
}
