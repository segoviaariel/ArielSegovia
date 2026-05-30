import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-search-table',
  standalone: true,
  template: `
    <section class="search-table">
      @if (showSearch()) {
        <div class="search-table-filters">
          <label>
            Buscar
            <input
              #searchInput
              type="search"
              [value]="search()"
              [placeholder]="searchPlaceholder()" />
          </label>

          <ng-content select="[search-table-filters]" />

          <div class="search-table-filter-actions">
            <button class="primary" type="button" [disabled]="loading()" (click)="applySearch(searchInput.value)">
              Buscar
            </button>
            @if (showClearFilters()) {
              <button class="ghost" type="button" [disabled]="loading()" (click)="clearFilters.emit()">
                Limpiar
              </button>
            }
          </div>
        </div>
      }

      <div class="search-table-toolbar">
        <div>
          <h3>{{ title() }}</h3>
          <p>
            Total: <strong>{{ total() }}</strong>
            @if (total() > 0) {
              <span> - Mostrando {{ rangeStart() }}-{{ rangeEnd() }}</span>
            }
          </p>
        </div>

      </div>

      @if (columns().length > 0) {
        <div class="search-table-head" [style.grid-template-columns]="columnTemplate()">
          @for (column of columns(); track column) {
            <span>{{ column }}</span>
          }
        </div>
      }

      <div class="search-table-content" [style.--search-table-columns]="columnTemplate()">
        <ng-content />
      </div>

      <div class="search-table-footer">
        <label>
          Por pagina
          <select [value]="pageSize()" (change)="updatePageSize($event)">
            @for (option of pageSizeOptions(); track option) {
              <option [value]="option">{{ option }}</option>
            }
          </select>
        </label>

        <div class="pager">
          <button
            type="button"
            [disabled]="loading() || safePage() <= 1 || total() === 0"
            (click)="previousPage()">
            Anterior
          </button>
          <span>Pagina {{ safePage() }} de {{ totalPages() }}</span>
          <button
            type="button"
            [disabled]="loading() || safePage() >= totalPages() || total() === 0"
            (click)="nextPage()">
            Siguiente
          </button>
        </div>
      </div>
    </section>
  `,
  styleUrl: './search-table.component.scss'
})
export class SearchTableComponent {
  title = input.required<string>();
  total = input(0);
  page = input(1);
  pageSize = input(10);
  pageSizeOptions = input<number[]>([5, 10, 20]);
  search = input('');
  searchPlaceholder = input('Buscar...');
  showSearch = input(true);
  showClearFilters = input(false);
  loading = input(false);
  columns = input<string[]>([]);
  columnTemplate = input('minmax(0, 1fr)');

  searchChange = output<string>();
  clearFilters = output<void>();
  pageChange = output<number>();
  pageSizeChange = output<number>();

  readonly safeTotal = computed(() => Math.max(0, Number(this.total()) || 0));
  readonly safePageSize = computed(() => Math.max(1, Number(this.pageSize()) || 1));
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.safeTotal() / this.safePageSize())));
  readonly safePage = computed(() => Math.min(Math.max(1, Number(this.page()) || 1), this.totalPages()));
  readonly rangeStart = computed(() => this.safeTotal() === 0 ? 0 : ((this.safePage() - 1) * this.safePageSize()) + 1);
  readonly rangeEnd = computed(() => Math.min(this.safePage() * this.safePageSize(), this.safeTotal()));

  applySearch(value: string): void {
    this.searchChange.emit(value);
  }

  updatePageSize(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.pageSizeChange.emit(Number(selectElement.value));
  }

  previousPage(): void {
    this.pageChange.emit(Math.max(1, this.safePage() - 1));
  }

  nextPage(): void {
    this.pageChange.emit(Math.min(this.totalPages(), this.safePage() + 1));
  }
}
