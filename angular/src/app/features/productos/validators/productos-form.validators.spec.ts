import { FormControl, FormGroup, ValidationErrors } from '@angular/forms';
import { Observable, firstValueFrom, of } from 'rxjs';

import {
  addOneYear,
  normalizeFormText,
  releaseDateValidator,
  revisionDateValidator,
  uniqueProductIdValidator
} from './productos-form.validators';

describe('productos form validators', () => {
  it('normalizes spaces and calculates the revision date one year later', () => {
    expect(normalizeFormText('  Cuenta   flexible  ')).toBe('Cuenta flexible');
    expect(addOneYear('2026-05-30')).toBe('2027-05-30');
  });

  it('rejects release dates before today', () => {
    const control = new FormControl('2026-05-29', releaseDateValidator('2026-05-30'));

    expect(control.errors?.['releaseDatePast']).toBeTrue();
  });

  it('rejects revision dates that are not exactly one year after release', () => {
    const form = new FormGroup({
      date_release: new FormControl('2026-05-30'),
      date_revision: new FormControl('2027-05-29')
    }, revisionDateValidator('date_release', 'date_revision'));

    expect(form.errors?.['revisionDateInvalid']).toBeTrue();
  });

  it('marks duplicated product ids returned by the backend', async () => {
    const validator = uniqueProductIdValidator({ existsById: () => of(true) });
    const control = new FormControl('trj-crd');
    const result = await firstValueFrom(validator(control) as Observable<ValidationErrors | null>);

    expect(result?.['productIdTaken']).toBeTrue();
  });
});
