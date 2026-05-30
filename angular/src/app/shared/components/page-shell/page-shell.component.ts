import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-page-shell',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <main class="page-shell">
      <section class="hero">
        <p class="eyebrow">{{ eyebrow() }}</p>
        <h1>{{ title() }}</h1>
        <p class="summary">{{ summary() }}</p>
      </section>

      <nav class="app-nav" aria-label="Secciones">
        <a routerLink="/products" routerLinkActive="is-active">Productos</a>
      </nav>

      <section class="content">
        <ng-content />
      </section>
    </main>
  `,
  styleUrl: './page-shell.component.scss'
})
export class PageShellComponent {
  title = input.required<string>();
  eyebrow = input('Angular');
  summary = input('');
}
