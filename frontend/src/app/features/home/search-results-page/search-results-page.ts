import { Component, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SearchResponse } from '../../../core/models/wiki.models';
import { ThemeService } from '../../../core/services/theme';

@Component({
  selector: 'app-search-results-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './search-results-page.html',
  styleUrl: './search-results-page.css',
})
export class SearchResultsPage {
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);

  /** Cargado por searchResolver al iniciar o cambiar ?q= / ?wiki=. */
  readonly results = input.required<SearchResponse>();
  readonly wiki = input<string | undefined>();

  readonly queryInput = signal('');

  constructor() {
    this.theme.resetTheme();
    effect(() => {
      this.queryInput.set(this.results().query);
    });
  }

  onSubmit(): void {
    const q = this.queryInput().trim();
    this.router.navigate(['/search'], {
      queryParams: {
        q: q || null,
        wiki: this.wiki() || null,
      },
    });
  }

  clearWikiFilter(): void {
    this.router.navigate(['/search'], {
      queryParams: { q: this.results().query || null },
    });
  }

  snippet(content: string, maxLength = 180): string {
    const plain = content.replace(/[#*_`>\-\[\]()!]/g, ' ').replace(/\s+/g, ' ').trim();
    return plain.length > maxLength ? `${plain.slice(0, maxLength)}...` : plain;
  }
}