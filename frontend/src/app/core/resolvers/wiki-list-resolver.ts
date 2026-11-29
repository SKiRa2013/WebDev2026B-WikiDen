import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Wiki } from '../models/wiki.models';
import { WikiService } from '../services/wiki';

export const wikiListResolver: ResolveFn<Wiki[]> = (route) => {
  const wikiService = inject(WikiService);
  const owner = route.queryParamMap.get('owner') ?? undefined;
  return wikiService.list(owner).pipe(catchError(() => of([])));
};