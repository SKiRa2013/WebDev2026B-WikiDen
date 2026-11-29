import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SearchResponse } from '../models/wiki.models';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly http = inject(HttpClient);

  search(query: string, wikiSlug?: string): Observable<SearchResponse> {
    let params = new HttpParams().set('q', query);
    if (wikiSlug) {
      params = params.set('wiki', wikiSlug);
    }
    return this.http.get<SearchResponse>('/api/search/', { params });
  }
}