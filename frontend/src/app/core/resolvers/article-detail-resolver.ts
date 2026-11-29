import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Article } from '../models/wiki.models';
import { ArticleService } from '../services/article';

export const articleDetailResolver: ResolveFn<Article> = (route) => {
  const articleService = inject(ArticleService);
  const router = inject(Router);
  const articleId = Number(route.paramMap.get('articleId'));
  const slug = route.paramMap.get('slug');

  return articleService.getById(articleId).pipe(
    catchError(() =>
      of(new RedirectCommand(router.parseUrl(slug ? `/wikis/${slug}` : '/'))),
    ),
  );
};