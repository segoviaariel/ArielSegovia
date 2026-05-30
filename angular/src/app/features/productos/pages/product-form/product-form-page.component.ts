import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiErrorResponse } from '../../../../core/errors/api-error-response.model';
import { PageShellComponent } from '../../../../shared/components/page-shell/page-shell.component';
import { FinancialProduct } from '../../models/productos.model';
import { ProductosService } from '../../services/productos.service';
import {
  addOneYear,
  normalizeFormText,
  releaseDateValidator,
  revisionDateValidator,
  uniqueProductIdValidator
} from '../../validators/productos-form.validators';

@Component({
  selector: 'app-product-form-page',
  imports: [PageShellComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form-page.component.html',
  styleUrl: '../../styles/productos-page.component.scss'
})
export class ProductFormPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productosService = inject(ProductosService);

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly productId = signal<string | null>(null);
  readonly originalProduct = signal<FinancialProduct | null>(null);
  readonly isEdit = computed(() => Boolean(this.productId()));

  readonly productForm = new FormGroup({
    id: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
      asyncValidators: [uniqueProductIdValidator(this.productosService)],
      updateOn: 'blur'
    }),
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(100)]
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(200)]
    }),
    logo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    date_release: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, releaseDateValidator()]
    }),
    date_revision: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  }, {
    validators: [revisionDateValidator('date_release', 'date_revision')]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.productId.set(id);
    this.productForm.controls.date_release.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(releaseDate => {
        if (releaseDate) {
          this.productForm.controls.date_revision.setValue(addOneYear(releaseDate));
        }
      });

    if (id) {
      this.productForm.controls.id.disable();
      this.loadProduct(id);
    }
  }

  save(): void {
    if (this.productForm.invalid || this.productForm.pending) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);
    const raw = this.productForm.getRawValue();
    const request = {
      name: normalizeFormText(raw.name),
      description: normalizeFormText(raw.description),
      logo: normalizeFormText(raw.logo),
      date_release: raw.date_release,
      date_revision: raw.date_revision
    };

    const operation = this.isEdit()
      ? this.productosService.update(String(this.productId()), request)
      : this.productosService.create({
        id: normalizeFormText(raw.id),
        ...request
      });

    operation
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: () => void this.router.navigateByUrl('/products'),
        error: error => this.handleError(error)
      });
  }

  resetForm(): void {
    const originalProduct = this.originalProduct();
    if (originalProduct) {
      this.patchForm(originalProduct);
      return;
    }

    this.productForm.reset({
      id: '',
      name: '',
      description: '',
      logo: '',
      date_release: '',
      date_revision: ''
    });
  }

  showRevisionDateError(): boolean {
    return Boolean(
      this.productForm.errors?.['revisionDateInvalid']
      && (this.productForm.controls.date_release.touched || this.productForm.controls.date_revision.touched)
    );
  }

  private loadProduct(id: string): void {
    this.loading.set(true);
    this.productosService.findAll()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: products => {
          const product = products.find(item => item.id === id);
          if (!product) {
            this.errorMessage.set('No existe un producto con ese identificador');
            return;
          }
          this.originalProduct.set(product);
          this.patchForm(product);
        },
        error: error => this.handleError(error)
      });
  }

  private patchForm(product: FinancialProduct): void {
    this.productForm.patchValue({
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.date_release,
      date_revision: product.date_revision
    });
  }

  private handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse && error.error) {
      const apiError = error.error as Partial<ApiErrorResponse>;
      this.errorMessage.set(apiError.message || 'No se pudo completar la operacion.');
      return;
    }
    this.errorMessage.set('No se pudo conectar con el backend.');
  }
}
