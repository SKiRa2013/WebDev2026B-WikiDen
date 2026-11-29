import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ChangeProposal,
  ProposalCreatePayload,
  ProposalStatus,
} from '../models/wiki.models';

@Injectable({ providedIn: 'root' })
export class ProposalService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/proposals';

  list(filters?: {
    wiki?: string;
    article?: number;
    status?: ProposalStatus | '';
  }): Observable<ChangeProposal[]> {
    let params = new HttpParams();
    if (filters?.wiki) {
      params = params.set('wiki', filters.wiki);
    }
    if (filters?.article) {
      params = params.set('article', String(filters.article));
    }
    if (filters?.status) {
      params = params.set('status', filters.status);
    }
    return this.http.get<ChangeProposal[]>(`${this.baseUrl}/`, { params });
  }

  getById(id: number): Observable<ChangeProposal> {
    return this.http.get<ChangeProposal>(`${this.baseUrl}/${id}/`);
  }

  create(payload: ProposalCreatePayload): Observable<ChangeProposal> {
    return this.http.post<ChangeProposal>(`${this.baseUrl}/`, payload);
  }

  approve(id: number, reviewNote = ''): Observable<ChangeProposal> {
    return this.http.post<ChangeProposal>(`${this.baseUrl}/${id}/approve/`, {
      review_note: reviewNote,
    });
  }

  reject(id: number, reviewNote = ''): Observable<ChangeProposal> {
    return this.http.post<ChangeProposal>(`${this.baseUrl}/${id}/reject/`, {
      review_note: reviewNote,
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`);
  }
}