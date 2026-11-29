import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { WikiShellData } from '../models/wiki.models';
import { WikiService } from '../services/wiki';

export const wikiShellResolver: ResolveFn<WikiShellData> = (route) => {
  const wikiService = inject(WikiService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug')!;

  return forkJoin({
    wiki: wikiService.getBySlug(slug),
    articles: wikiService.getArticles(slug),
  }).pipe(
    catchError(() => of(new RedirectCommand(router.parseUrl('/')))),
  );
};