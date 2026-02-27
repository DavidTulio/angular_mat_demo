import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideNativeDateAdapter } from '@angular/material/core';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideAnimationsAsync(),
        provideNativeDateAdapter()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have an invalid form when empty', () => {
    expect(component.formdata.valid).toBeFalsy();
  });

  it('should require a valid email', () => {
    const email = component.formdata.controls['email'];
    email.setValue('not-an-email');
    expect(email.hasError('email')).toBeTruthy();
  });

  it('should require password to be at least 8 characters', () => {
    const password = component.formdata.controls['password'];
    password.setValue('short');
    expect(password.hasError('minlength')).toBeTruthy();
  });

  it('should be valid when all required fields are filled correctly', () => {
    component.formdata.setValue({
      userName: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      gender: 'Male',
      birthDate: new Date('2000-01-01'),
      address: '123 Main St',
      angularSkillLevel: 7,
      country: 'Philippines',
      agreeToTerms: true
    });
    expect(component.formdata.valid).toBeTruthy();
  });
});
