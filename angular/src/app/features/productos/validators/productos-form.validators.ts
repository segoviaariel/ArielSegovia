import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, catchError, map, of, timer, switchMap } from 'rxjs';

export interface ProductIdVerifier {
  existsById(id: string): Observable<boolean>;
}

export function normalizeFormText(value: string | null | undefined): string {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

export function releaseDateValidator(today = todayIso()): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');
    if (!value) {
      return null;
    }

    return value >= today ? null : { releaseDatePast: true };
  };
}

export function revisionDateValidator(releaseControlName: string, revisionControlName: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const release = String(control.get(releaseControlName)?.value ?? '');
    const revision = String(control.get(revisionControlName)?.value ?? '');
    if (!release || !revision) {
      return null;
    }

    return revision === addOneYear(release) ? null : { revisionDateInvalid: true };
  };
}

export function uniqueProductIdValidator(verifier: ProductIdVerifier): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const id = normalizeFormText(control.value);
    if (id.length < 3 || id.length > 10) {
      return of(null);
    }

    return timer(250).pipe(
      switchMap(() => verifier.existsById(id)),
      map(exists => exists ? { productIdTaken: true } : null),
      catchError(() => of(null))
    );
  };
}

export function addOneYear(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) {
    return '';
  }

  const nextDate = new Date(Date.UTC(year + 1, month - 1, day));
  return nextDate.toISOString().slice(0, 10);
}

function todayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}
