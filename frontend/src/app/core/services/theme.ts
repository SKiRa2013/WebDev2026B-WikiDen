import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Wiki } from '../models/wiki.models';

const DEFAULT_THEME = {
  primary: '#0d6efd',
  secondary: '#6c757d',
  background: '#ffffff',
  text: '#212529',
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  applyWikiTheme(wiki: Pick<
    Wiki,
    'primary_color' | 'secondary_color' | 'background_color' | 'text_color'
  >): void {
    const root = this.document.documentElement.style;
    root.setProperty('--wiki-primary', wiki.primary_color || DEFAULT_THEME.primary);
    root.setProperty('--wiki-secondary', wiki.secondary_color || DEFAULT_THEME.secondary);
    root.setProperty('--wiki-bg', wiki.background_color || DEFAULT_THEME.background);
    root.setProperty('--wiki-text', wiki.text_color || DEFAULT_THEME.text);
  }

  resetTheme(): void {
    const root = this.document.documentElement.style;
    root.setProperty('--wiki-primary', DEFAULT_THEME.primary);
    root.setProperty('--wiki-secondary', DEFAULT_THEME.secondary);
    root.setProperty('--wiki-bg', DEFAULT_THEME.background);
    root.setProperty('--wiki-text', DEFAULT_THEME.text);
  }
}