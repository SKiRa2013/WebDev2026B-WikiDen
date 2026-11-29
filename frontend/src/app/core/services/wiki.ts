import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Article,
  ChangeProposal,
  ProposalStatus,
  Wiki,
  WikiPayload,
} from '../models/wiki.models';

@Injectable({ providedIn: 'root' })
export class WikiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/wikis';

  list(owner?: string): Observable<Wiki[]> {
    let params = new HttpParams();
    if (owner) {
      params = params.set('owner', owner);
    }
    return this.http.get<Wiki[]>(`${this.baseUrl}/`, { params });
  }

  getBySlug(slug: string): Observable<Wiki> {
    return this.http.get<Wiki>(`${this.baseUrl}/${slug}/`);
  }

  create(payload: WikiPayload): Observable<Wiki> {
    return this.http.post<Wiki>(`${this.baseUrl}/`, this.toFormData(payload));
  }

  update(slug: string, payload: Partial<WikiPayload>): Observable<Wiki> {
    return this.http.patch<Wiki>(
      `${this.baseUrl}/${slug}/`,
      this.toFormData(payload),
    );
  }

  delete(slug: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${slug}/`);
  }

  getArticles(slug: string): Observable<Article[]> {
    return this.http.get<Article[]>(`${this.baseUrl}/${slug}/articles/`);
  }

  getProposals(slug: string, status?: ProposalStatus | ''): Observable<ChangeProposal[]> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<ChangeProposal[]>(`${this.baseUrl}/${slug}/proposals/`, {
      params,
    });
  }

  private toFormData(payload: Partial<WikiPayload>): FormData {
    const formData = new FormData();
    const textFields: (keyof WikiPayload)[] = [
      'title',
      'description',
      'primary_color',
      'secondary_color',
      'background_color',
      'text_color',
    ];

    for (const field of textFields) {
      const value = payload[field];
      if (typeof value === 'string') {
        formData.append(field, value);
      }
    }

    if (payload.logo instanceof File) {
      formData.append('logo', payload.logo);
    }
    if (payload.banner instanceof File) {
      formData.append('banner', payload.banner);
    }
    return formData;
  }
}