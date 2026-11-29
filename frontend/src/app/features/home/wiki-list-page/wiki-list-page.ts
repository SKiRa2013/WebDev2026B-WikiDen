import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Wiki } from '../../../core/models/wiki.models';
import { AuthService } from '../../../core/services/auth';
import { ThemeService } from '../../../core/services/theme';

@Component({
  selector: 'app-wiki-list-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './wiki-list-page.html',
  styleUrl: './wiki-list-page.css',
})
export class WikiListPage implements OnInit {
  readonly auth = inject(AuthService);
  private readonly theme = inject(ThemeService);

  /** Cargado por wikiListResolver antes de activar la vista. */
  readonly wikis = input.required<Wiki[]>();
  /** Query param opcional (?owner=me). */
  readonly owner = input<string | undefined>();

  ngOnInit(): void {
    this.theme.resetTheme();
  }
}