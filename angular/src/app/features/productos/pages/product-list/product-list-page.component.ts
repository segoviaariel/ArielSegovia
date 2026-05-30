import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiErrorResponse } from '../../../../core/errors/api-error-response.model';
import { PageShellComponent } from '../../../../shared/components/page-shell/page-shell.component';
import { SearchTableComponent } from '../../../../shared/components/search-table/search-table.component';
import { FinancialProduct } from '../../models/productos.model';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-product-list-page',
  imports: [PageShellComponent, RouterLink, SearchTableComponent],
  templateUrl: './product-list-page.component.html',
  styleUrl: '../../styles/productos-page.component.scss'
})
export class ProductListPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly productosService = inject(ProductosService);

  readonly products = signal<FinancialProduct[]>([]);
  readonly loading = signal(false);
  readonly deleting = signal(false);
  readonly search = signal('');
  readonly page = signal(1);
  readonly pageSize = signal(5);
  readonly openedMenuId = signal<string | null>(null);
  readonly productToDelete = signal<FinancialProduct | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  readonly filteredProducts = computed(() => {
    const search = this.normalizeText(this.search());
    if (!search) {
      return this.products();
    }

    return this.products().filter(product => {
      const searchable = [
        product.id,
        product.name,
        product.description,
        product.logo,
        product.date_release,
        product.date_revision
      ].join(' ');
      return this.normalizeText(searchable).includes(search);
    });
  });

  readonly pagedProducts = computed(() =>
    this.paginate(this.filteredProducts(), this.page(), this.pageSize())
  );

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.clearMessages();

    this.productosService.findAll()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: products => {
          this.products.set(products);
          this.page.set(1);
        },
        error: error => this.handleError(error)
      });
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.page.set(1);
  }

  clearFilters(): void {
    this.search.set('');
    this.page.set(1);
  }

  onPageChange(page: number): void {
    this.page.set(page);
  }

  onPageSizeChange(pageSize: number): void {
    this.pageSize.set(pageSize);
    this.page.set(1);
  }

  toggleMenu(productId: string): void {
    this.openedMenuId.update(currentId => currentId === productId ? null : productId);
  }

  openDeleteConfirmation(product: FinancialProduct): void {
    this.openedMenuId.set(null);
    this.productToDelete.set(product);
  }

  closeDeleteConfirmation(): void {
    if (!this.deleting()) {
      this.productToDelete.set(null);
    }
  }

  deleteProduct(): void {
    const product = this.productToDelete();
    if (!product) {
      return;
    }

    this.deleting.set(true);
    this.clearMessages();
    this.productosService.delete(product.id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.deleting.set(false))
      )
      .subscribe({
        next: response => {
          this.products.update(items => items.filter(item => item.id !== product.id));
          this.productToDelete.set(null);
          this.successMessage.set(response.message);
        },
        error: error => this.handleError(error)
      });
  }

  trackProduct(_: number, product: FinancialProduct): string {
    return product.id;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.openedMenuId.set(null);
    this.closeDeleteConfirmation();
  }

  private clearMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  private handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse && error.error) {
      const apiError = error.error as Partial<ApiErrorResponse>;
      this.errorMessage.set(apiError.message || 'No se pudo completar la operacion.');
      return;
    }
    this.errorMessage.set('No se pudo conectar con el backend.');
  }

  private normalizeText(value: string): string {
    return value.trim().toLowerCase();
  }

  private paginate<T>(items: T[], page: number, pageSize: number): T[] {
    const safePageSize = Math.max(1, pageSize);
    const totalPages = Math.max(1, Math.ceil(items.length / safePageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * safePageSize;
    return items.slice(start, start + safePageSize);
  }
}
