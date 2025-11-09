import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  companyForm: FormGroup;

  constructor(private fb: FormBuilder) {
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
      console.log('Registracijos duomenys:', this.companyForm.value);
    } else {
      console.log('Forma nėra validi. Patikrinkite klaidas.');
      this.companyForm.markAllAsTouched();
    }
  }
}
