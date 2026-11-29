import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ArticleImage } from '../models/wiki.models';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/images';

  list(filters?: { wiki?: string; article?: number }): Observable<ArticleImage[]> {
    let params = new HttpParams();
    if (filters?.wiki) {
      params = params.set('wiki', filters.wiki);
    }
    if (filters?.article) {
      params = params.set('article', String(filters.article));
    }
    return this.http.get<ArticleImage[]>(`${this.baseUrl}/`, { params });
  }

  upload(
    wikiId: number,
    file: File,
    options?: { articleId?: number | null; caption?: string },
  ): Observable<ArticleImage> {
    const formData = new FormData();
    formData.append('wiki', String(wikiId));
    formData.append('image', file);
    if (options?.articleId) {
      formData.append('article', String(options.articleId));
    }
    if (options?.caption) {
      formData.append('caption', options.caption);
    }
    return this.http.post<ArticleImage>(`${this.baseUrl}/`, formData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`);
  }
}