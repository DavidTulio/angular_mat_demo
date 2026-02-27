import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

// Angular Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';       // Extra #1
import { MatCheckboxModule } from '@angular/material/checkbox';   // Extra #2
import { MatTooltipModule } from '@angular/material/tooltip';     // Extra #3
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSliderModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatIconModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  // Component properties (data model)
  userName: string = '';
  email: string = '';
  password: string = '';
  gender: string = '';
  address: string = '';
  birthDate!: Date;
  angularSkillLevel: number = 5;
  minSkillLevel: number = 1;
  maxSkillLevel: number = 10;
  country: string = '';
  agreeToTerms: boolean = false;
  submitted: boolean = false;

  countries: string[] = [
    'Philippines', 'United States', 'United Kingdom',
    'Canada', 'Australia', 'Japan', 'Singapore', 'Germany', 'France', 'Other'
  ];

  // Reactive FormGroup with validators
  formdata = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', [Validators.required]),
    birthDate: new FormControl<Date | null>(null, [Validators.required]),
    address: new FormControl(''),
    angularSkillLevel: new FormControl(5),
    country: new FormControl('', [Validators.required]),
    agreeToTerms: new FormControl(false, [Validators.requiredTrue]),
  });

  onClickSubmit() {
    this.submitted = true;

    if (this.formdata.valid) {
      const data = this.formdata.value;
      this.userName = data.userName ?? '';
      this.email = data.email ?? '';
      this.password = data.password ?? '';
      this.gender = data.gender ?? '';
      this.address = data.address ?? '';
      this.birthDate = data.birthDate as Date;
      this.angularSkillLevel = data.angularSkillLevel ?? 5;
      this.country = data.country ?? '';
      this.agreeToTerms = data.agreeToTerms ?? false;
      console.log('Form submitted successfully!', this.formdata.value);
    } else {
      this.formdata.markAllAsTouched();
      console.log('Form is not valid!');
    }
  }

  resetForm() {
    this.formdata.reset({ angularSkillLevel: 5 });
    this.submitted = false;
  }
}
