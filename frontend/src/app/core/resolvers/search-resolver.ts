import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { SearchResponse } from '../models/wiki.models';
import { SearchService } from '../services/search';

export const searchResolver: ResolveFn<SearchResponse> = (route) => {
  const searchService = inject(SearchService);
  const query = (route.queryParamMap.get('q') ?? '').trim();
  const wikiSlug = route.queryParamMap.get('wiki') ?? undefined;

  if (!query) {
    return of({ query: '', wikis: [], articles: [] });
  }

  return searchService
    .search(query, wikiSlug)
    .pipe(catchError(() => of({ query, wikis: [], articles: [] })));
};