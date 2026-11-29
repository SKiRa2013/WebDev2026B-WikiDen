import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Article, ArticlePayload } from '../models/wiki.models';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/articles';

  list(wikiSlug?: string): Observable<Article[]> {
    let params = new HttpParams();
    if (wikiSlug) {
      params = params.set('wiki', wikiSlug);
    }
    return this.http.get<Article[]>(`${this.baseUrl}/`, { params });
  }

  getById(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.baseUrl}/${id}/`);
  }

  create(payload: ArticlePayload): Observable<Article> {
    return this.http.post<Article>(`${this.baseUrl}/`, payload);
  }

  update(id: number, payload: Partial<ArticlePayload>): Observable<Article> {
    return this.http.patch<Article>(`${this.baseUrl}/${id}/`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`);
  }
}