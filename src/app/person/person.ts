import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { PhoneFormatPipe } from '../pipes/phone-format-pipe';

// Custom validator: province must be a valid Canadian province or territory
function provinceValidator(control: AbstractControl): ValidationErrors | null {
  const validProvinces: Record<string, string> = {
    'alberta': 'AB', 'ab': 'AB',
    'british columbia': 'BC', 'bc': 'BC',
    'manitoba': 'MB', 'mb': 'MB',
    'new brunswick': 'NB', 'nb': 'NB',
    'newfoundland and labrador': 'NL', 'nl': 'NL',
    'nova scotia': 'NS', 'ns': 'NS',
    'ontario': 'ON', 'on': 'ON',
    'prince edward island': 'PE', 'pe': 'PE',
    'quebec': 'QC', 'qc': 'QC',
    'saskatchewan': 'SK', 'sk': 'SK',
    'northwest territories': 'NT', 'nt': 'NT',
    'nunavut': 'NU', 'nu': 'NU',
    'yukon': 'YT', 'yt': 'YT'
  };
  const value = control.value;
  if (!value) {
    return null;
  }
  const isValid = String(value).toLowerCase() in validProvinces;
  return isValid ? null : { invalidProvince: true };
}

@Component({
  selector: 'app-person',
  standalone: true,
  imports: [ReactiveFormsModule, PhoneFormatPipe],
  templateUrl: './person.html',
  styleUrl: './person.css'
})
export class Person {
  personForm = new FormGroup({
    id: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(100)
    ]),
    firstName: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z ]*$')
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z ]*$')
    ]),
    address: new FormControl('', [Validators.required]),
    city: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z ]*$')
    ]),
    province: new FormControl('', [
      Validators.required,
      provinceValidator
    ]),
    phone: new FormControl('', [Validators.required]),
    lastUpdated: new FormControl('')
  });

  onSubmit() {
    console.log(this.personForm.value);
  }
}