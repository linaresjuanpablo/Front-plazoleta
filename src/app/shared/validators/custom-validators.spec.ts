import { FormControl } from '@angular/forms';
import {
  dniValidator,
  phoneValidator,
  minAgeValidator,
  notOnlyNumericValidator,
  positiveIntegerValidator,
  passwordMatchValidator,
} from './custom-validators';

describe('Custom Validators', () => {
  describe('dniValidator', () => {
    const validator = dniValidator();

    it('should return null for valid numeric DNI', () => {
      const control = new FormControl('12345678');
      expect(validator(control)).toBeNull();
    });

    it('should return error for non-numeric DNI', () => {
      const control = new FormControl('ABC123');
      expect(validator(control)).toEqual({ dniInvalid: true });
    });

    it('should return null for empty value', () => {
      const control = new FormControl('');
      expect(validator(control)).toBeNull();
    });
  });

  describe('phoneValidator', () => {
    const validator = phoneValidator();

    it('should return null for valid phone', () => {
      const control = new FormControl('+573001234567');
      expect(validator(control)).toBeNull();
    });

    it('should return null for digits only', () => {
      const control = new FormControl('3001234567');
      expect(validator(control)).toBeNull();
    });

    it('should return error for invalid phone', () => {
      const control = new FormControl('abc123');
      expect(validator(control)).toEqual({ phoneInvalid: true });
    });
  });

  describe('minAgeValidator', () => {
    it('should return null for age >= 18', () => {
      const validator = minAgeValidator(18);
      const date = new Date();
      date.setFullYear(date.getFullYear() - 20);
      const control = new FormControl(date.toISOString().split('T')[0]);
      expect(validator(control)).toBeNull();
    });

    it('should return error for age < 18', () => {
      const validator = minAgeValidator(18);
      const date = new Date();
      date.setFullYear(date.getFullYear() - 16);
      const control = new FormControl(date.toISOString().split('T')[0]);
      expect(validator(control)).not.toBeNull();
    });
  });

  describe('notOnlyNumericValidator', () => {
    const validator = notOnlyNumericValidator();

    it('should return null for text name', () => {
      const control = new FormControl('La Trattoria');
      expect(validator(control)).toBeNull();
    });

    it('should return error for purely numeric name', () => {
      const control = new FormControl('12345');
      expect(validator(control)).toEqual({ onlyNumeric: true });
    });
  });

  describe('positiveIntegerValidator', () => {
    const validator = positiveIntegerValidator();

    it('should return null for positive integer', () => {
      const control = new FormControl(25000);
      expect(validator(control)).toBeNull();
    });

    it('should return error for zero', () => {
      const control = new FormControl(0);
      expect(validator(control)).toEqual({ positiveInteger: true });
    });

    it('should return error for negative', () => {
      const control = new FormControl(-1);
      expect(validator(control)).toEqual({ positiveInteger: true });
    });

    it('should return error for decimal', () => {
      const control = new FormControl(1.5);
      expect(validator(control)).toEqual({ positiveInteger: true });
    });
  });
});
