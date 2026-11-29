import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ArticleImage } from '../models/wiki.models';
import { ImageService } from '../services/image';

export const wikiImagesResolver: ResolveFn<ArticleImage[]> = (route) => {
  const imageService = inject(ImageService);
  const slug = route.paramMap.get('slug') ?? undefined;
  return imageService.list({ wiki: slug }).pipe(catchError(() => of([])));
};