import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Recibido automáticamente desde ?returnUrl=... si vino del authGuard. */
  readonly returnUrl = input<string | undefined>();

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigateByUrl(this.returnUrl() || '/');
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        const body = err.error;
        if (body?.non_field_errors?.length) {
          this.errorMessage.set(body.non_field_errors[0]);
        } else if (body?.detail) {
          this.errorMessage.set(body.detail);
        } else {
          this.errorMessage.set('No se pudo iniciar sesión. Verifica tus datos.');
        }
      },
    });
  }
}