import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Article, WikiShellData } from '../../../core/models/wiki.models';
import { ArticleService } from '../../../core/services/article';
import { AuthService } from '../../../core/services/auth';
import { WikiShell } from '../../wikis/wiki-shell/wiki-shell';

@Component({
  selector: 'app-article-detail-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './article-detail-page.html',
  styleUrl: './article-detail-page.css',
})
export class ArticleDetailPage {
  readonly auth = inject(AuthService);
  private readonly articleService = inject(ArticleService);
  private readonly router = inject(Router);
  private readonly wikiShell = inject(WikiShell, { optional: true });

  /** Heredado del padre WikiShell. */
  readonly wikiData = input.required<WikiShellData>();
  /** Presente en /wikis/:slug/articles/:articleId (cargado por articleDetailResolver). */
  readonly article = input<Article | undefined>();

  readonly deleting = signal(false);

  readonly wiki = computed(() => this.wikiShell?.wiki() ?? this.wikiData().wiki);

  readonly activeArticle = computed<Article | null>(() => {
    const direct = this.article();
    if (direct) {
      return direct;
    }
    const list = this.wikiShell ? this.wikiShell.articles() : this.wikiData().articles;
    return list.find((item) => item.is_home) ?? list[0] ?? null;
  });

  readonly canManage = computed(() => this.auth.canManageWiki(this.wiki().owner));

  /** Cualquier visitante (anónimo o registrado) que NO sea el dueño puede enviar PR. */
  readonly canPropose = computed(() => {
    const user = this.auth.currentUser();
    return !user || user.id !== this.wiki().owner;
  });

  onDelete(): void {
    const current = this.activeArticle();
    if (!current) {
      return;
    }
    if (!confirm(`¿Eliminar el artículo "${current.title}"?`)) {
      return;
    }

    this.deleting.set(true);
    this.articleService.delete(current.id).subscribe({
      next: () => {
        this.deleting.set(false);
        this.wikiShell?.refresh();
        this.router.navigate(['/wikis', this.wiki().slug]);
      },
      error: () => {
        this.deleting.set(false);
      },
    });
  }
}