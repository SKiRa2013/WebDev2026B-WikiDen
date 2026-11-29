import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Article, WikiShellData } from '../../../core/models/wiki.models';
import { AuthService } from '../../../core/services/auth';
import { ProposalService } from '../../../core/services/proposal';
import { WikiShell } from '../../wikis/wiki-shell/wiki-shell';

@Component({
  selector: 'app-proposal-create-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './proposal-create-page.html',
  styleUrl: './proposal-create-page.css',
})
export class ProposalCreatePage {
  private readonly fb = inject(FormBuilder);
  readonly auth = inject(AuthService);
  private readonly proposalService = inject(ProposalService);
  private readonly router = inject(Router);
  private readonly wikiShell = inject(WikiShell, { optional: true });

  readonly wikiData = input.required<WikiShellData>();
  readonly article = input.required<Article>();

  readonly wiki = computed(() => this.wikiShell?.wiki() ?? this.wikiData().wiki);
  readonly isOwner = computed(
    () => this.auth.currentUser()?.id === this.wiki().owner,
  );

  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    guest_name: ['', [Validators.maxLength(100)]],
    proposed_title: ['', [Validators.required, Validators.maxLength(200)]],
    proposed_content: ['', [Validators.required]],
    summary: ['', [Validators.required, Validators.maxLength(300)]],
  });

  constructor() {
    effect(() => {
      const current = this.article();
      this.form.patchValue(
        {
          proposed_title: current.title,
          proposed_content: current.content,
        },
        { emitEvent: false },
      );
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const current = this.article();
    const values = this.form.getRawValue();

    const unchanged =
      values.proposed_title.trim() === current.title.trim() &&
      values.proposed_content === current.content;

    if (unchanged) {
      this.errorMessage.set(
        'Debes modificar el título o el contenido antes de enviar la sugerencia.',
      );
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    this.proposalService
      .create({
        article: current.id,
        guest_name: this.auth.isAuthenticated() ? '' : values.guest_name.trim(),
        proposed_title: values.proposed_title.trim(),
        proposed_content: values.proposed_content,
        summary: values.summary.trim(),
      })
      .subscribe({
        next: (created) => {
          this.submitting.set(false);
          this.wikiShell?.refresh();
          this.router.navigate([
            '/wikis',
            this.wiki().slug,
            'proposals',
            created.id,
          ]);
        },
        error: (err: HttpErrorResponse) => {
          this.submitting.set(false);
          const body = err.error;
          if (Array.isArray(body) && body.length > 0) {
            this.errorMessage.set(String(body[0]));
          } else if (body?.detail) {
            this.errorMessage.set(body.detail);
          } else {
            this.errorMessage.set('No se pudo enviar la sugerencia de cambio.');
          }
        },
      });
  }
}