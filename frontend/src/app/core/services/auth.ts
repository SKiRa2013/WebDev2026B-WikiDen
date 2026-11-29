import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, of, tap } from 'rxjs';
import {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from '../models/wiki.models';

const TOKEN_KEY = 'wikihub_auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/auth';

  private readonly _currentUser = signal<User | null>(null);
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);
  readonly isAdmin = computed(() => this._currentUser()?.is_staff ?? false);

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /** Se ejecuta en provideAppInitializer antes de que arranquen guards y resolvers. */
  restoreSession(): Observable<User | null> {
    if (!this.getToken()) {
      return of(null);
    }
    return this.http.get<User>(`${this.baseUrl}/me/`).pipe(
      tap((user) => this._currentUser.set(user)),
      catchError(() => {
        this.clearLocalSession();
        return of(null);
      }),
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register/`, payload).pipe(
      tap((res) => this.persistSession(res)),
    );
  }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login/`, payload).pipe(
      tap((res) => this.persistSession(res)),
    );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/logout/`, {}).pipe(
      catchError(() => of(undefined)),
      finalize(() => this.clearLocalSession()),
    );
  }

  canManageWiki(ownerId: number): boolean {
    const user = this._currentUser();
    return Boolean(user && (user.is_staff || user.id === ownerId));
  }

  clearLocalSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    this._currentUser.set(null);
  }

  private persistSession(res: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    this._currentUser.set(res.user);
  }
}