import {
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Article, Wiki, WikiShellData } from '../../../core/models/wiki.models';
import { AuthService } from '../../../core/services/auth';
import { ThemeService } from '../../../core/services/theme';
import { WikiService } from '../../../core/services/wiki';

@Component({
  selector: 'app-wiki-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './wiki-shell.html',
  styleUrl: './wiki-shell.css',
})
export class WikiShell implements OnDestroy {
  readonly auth = inject(AuthService);
  private readonly theme = inject(ThemeService);
  private readonly wikiService = inject(WikiService);
  private readonly router = inject(Router);

  /** Cargado por wikiShellResolver antes de entrar a cualquier ruta de la wiki. */
  readonly wikiData = input.required<WikiShellData>();

  readonly wiki = signal<Wiki | null>(null);
  readonly articles = signal<Article[]>([]);
  readonly localSearch = signal('');

  readonly canManage = computed(() => {
    const current = this.wiki();
    return current ? this.auth.canManageWiki(current.owner) : false;
  });

  constructor() {
    effect(() => {
      const data = this.wikiData();
      this.wiki.set(data.wiki);
      this.articles.set(data.articles);
      this.theme.applyWikiTheme(data.wiki);
    });
  }

  ngOnDestroy(): void {
    this.theme.resetTheme();
  }

  /** Permite a las rutas hijas actualizar el banner/tema inmediatamente tras guardar. */
  setWiki(updated: Wiki): void {
    this.wiki.set(updated);
    this.theme.applyWikiTheme(updated);
  }

  /** Recarga wiki y lista de artículos (usado tras crear/editar/borrar artículos o aprobar PRs). */
  refresh(): void {
    const slug = this.wiki()?.slug;
    if (!slug) {
      return;
    }
    forkJoin({
      wiki: this.wikiService.getBySlug(slug),
      articles: this.wikiService.getArticles(slug),
    }).subscribe(({ wiki, articles }) => {
      this.wiki.set(wiki);
      this.articles.set(articles);
      this.theme.applyWikiTheme(wiki);
    });
  }

  onSearchInWiki(): void {
    const q = this.localSearch().trim();
    const slug = this.wiki()?.slug;
    if (!q || !slug) {
      return;
    }
    this.router.navigate(['/search'], { queryParams: { q, wiki: slug } });
  }
}