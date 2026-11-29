import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { WikiShellData } from '../../../core/models/wiki.models';
import { AuthService } from '../../../core/services/auth';
import { ThemeService } from '../../../core/services/theme';
import { WikiService } from '../../../core/services/wiki';
import { WikiShell } from '../wiki-shell/wiki-shell';

const HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;

@Component({
  selector: 'app-wiki-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './wiki-form-page.html',
  styleUrl: './wiki-form-page.css',
})
export class WikiFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly wikiService = inject(WikiService);
  private readonly auth = inject(AuthService);
  private readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly wikiShell = inject(WikiShell, { optional: true });

  /** Presente solo en /wikis/:slug/settings (heredado de WikiShell). */
  readonly wikiData = input<WikiShellData | undefined>();

  readonly existingWiki = computed(
    () => this.wikiShell?.wiki() ?? this.wikiData()?.wiki ?? null,
  );
  readonly isEditMode = computed(() => this.existingWiki() !== null);
  readonly forbidden = computed(() => {
    const wiki = this.existingWiki();
    return Boolean(wiki && !this.auth.canManageWiki(wiki.owner));
  });

  readonly logoFile = signal<File | null>(null);
  readonly bannerFile = signal<File | null>(null);
  readonly logoPreview = signal<string | null>(null);
  readonly bannerPreview = signal<string | null>(null);

  readonly saving = signal(false);
  readonly deleting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(150)]],
    description: [''],
    primary_color: ['#0d6efd', [Validators.required, Validators.pattern(HEX_PATTERN)]],
    secondary_color: ['#6c757d', [Validators.required, Validators.pattern(HEX_PATTERN)]],
    background_color: ['#ffffff', [Validators.required, Validators.pattern(HEX_PATTERN)]],
    text_color: ['#212529', [Validators.required, Validators.pattern(HEX_PATTERN)]],
  });

  constructor() {
    effect(() => {
      const wiki = this.existingWiki();
      if (wiki) {
        this.form.patchValue(
          {
            title: wiki.title,
            description: wiki.description,
            primary_color: wiki.primary_color,
            secondary_color: wiki.secondary_color,
            background_color: wiki.background_color,
            text_color: wiki.text_color,
          },
          { emitEvent: false },
        );
        if (!this.logoFile()) {
          this.logoPreview.set(wiki.logo);
        }
        if (!this.bannerFile()) {
          this.bannerPreview.set(wiki.banner);
        }
      } else {
        this.theme.resetTheme();
      }
    });
  }

  onFileChange(field: 'logo' | 'banner', event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;
    if (!file) {
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    if (field === 'logo') {
      this.logoFile.set(file);
      this.logoPreview.set(previewUrl);
    } else {
      this.bannerFile.set(file);
      this.bannerPreview.set(previewUrl);
    }
  }

  applyPreset(primary: string, secondary: string, bg: string, text: string): void {
    this.form.patchValue({
      primary_color: primary,
      secondary_color: secondary,
      background_color: bg,
      text_color: text,
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const payload = {
      ...this.form.getRawValue(),
      logo: this.logoFile(),
      banner: this.bannerFile(),
    };

    const current = this.existingWiki();
    const request$ = current
      ? this.wikiService.update(current.slug, payload)
      : this.wikiService.create(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.wikiShell?.setWiki(saved);
        this.router.navigate(['/wikis', saved.slug]);
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errorMessage.set(
          err.error?.detail || 'No se pudo guardar la wiki. Revisa los campos.',
        );
      },
    });
  }

  onDeleteWiki(): void {
    const current = this.existingWiki();
    if (!current) {
      return;
    }
    if (!confirm(`¿Eliminar permanentemente la wiki "${current.title}" y todos sus artículos?`)) {
      return;
    }

    this.deleting.set(true);
    this.wikiService.delete(current.slug).subscribe({
      next: () => {
        this.deleting.set(false);
        this.router.navigate(['/']);
      },
      error: () => {
        this.deleting.set(false);
        this.errorMessage.set('No se pudo eliminar la wiki.');
      },
    });
  }
}