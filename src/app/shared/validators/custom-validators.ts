import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dniValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const valid = /^\d+$/.test(control.value);
    return valid ? null : { dniInvalid: true };
  };
}

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const valid = /^\+?\d{1,13}$/.test(control.value);
    return valid ? null : { phoneInvalid: true };
  };
}

export function minAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const birthDate = new Date(control.value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    const actualAge =
      monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;
    return actualAge >= minAge ? null : { minAge: { required: minAge, actual: actualAge } };
  };
}

export function notOnlyNumericValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const onlyNumbers = /^\d+$/.test(control.value.trim());
    return onlyNumbers ? { onlyNumeric: true } : null;
  };
}

export function positiveIntegerValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined || control.value === '')
      return null;
    const val = Number(control.value);
    const valid = Number.isInteger(val) && val >= 1;
    return valid ? null : { positiveInteger: true };
  };
}

export function passwordMatchValidator(passwordField: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;
    const password = parent.get(passwordField)?.value;
    return control.value === password ? null : { passwordMismatch: true };
  };
}
