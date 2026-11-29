import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  Article,
  ArticleImage,
  WikiShellData,
} from '../../../core/models/wiki.models';
import { ArticleService } from '../../../core/services/article';
import { AuthService } from '../../../core/services/auth';
import { ImageUploader } from '../../../shared/image-uploader/image-uploader';
import { WikiShell } from '../../wikis/wiki-shell/wiki-shell';

@Component({
  selector: 'app-article-editor-page',
  imports: [ReactiveFormsModule, RouterLink, ImageUploader],
  templateUrl: './article-editor-page.html',
  styleUrl: './article-editor-page.css',
})
export class ArticleEditorPage {
  private readonly fb = inject(FormBuilder);
  private readonly articleService = inject(ArticleService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly wikiShell = inject(WikiShell, { optional: true });

  readonly wikiData = input.required<WikiShellData>();
  readonly images = input.required<ArticleImage[]>();
  /** Presente solo al editar un artículo existente. */
  readonly article = input<Article | undefined>();

  readonly contentArea = viewChild<ElementRef<HTMLTextAreaElement>>('contentArea');

  readonly wiki = computed(() => this.wikiShell?.wiki() ?? this.wikiData().wiki);
  readonly isEditMode = computed(() => this.article() !== undefined);
  readonly forbidden = computed(() => !this.auth.canManageWiki(this.wiki().owner));

  readonly saving = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    content: ['', [Validators.required]],
    is_home: [false],
  });

  constructor() {
    effect(() => {
      const existing = this.article();
      if (existing) {
        this.form.patchValue(
          {
            title: existing.title,
            content: existing.content,
            is_home: existing.is_home,
          },
          { emitEvent: false },
        );
      }
    });
  }

  /** Inserta el snippet Markdown de una imagen en la posición actual del cursor. */
  onInsertMarkdown(snippet: string): void {
    const textarea = this.contentArea()?.nativeElement;
    const current = this.form.controls.content.value;

    if (!textarea) {
      this.form.controls.content.setValue(`${current}\n${snippet}\n`);
      return;
    }

    const start = textarea.selectionStart ?? current.length;
    const end = textarea.selectionEnd ?? current.length;
    const inserted = `\n${snippet}\n`;
    const updated = current.slice(0, start) + inserted + current.slice(end);

    this.form.controls.content.setValue(updated);
    this.form.controls.content.markAsDirty();

    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + inserted.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const values = this.form.getRawValue();
    const existing = this.article();

    const request$ = existing
      ? this.articleService.update(existing.id, values)
      : this.articleService.create({ ...values, wiki: this.wiki().id });

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.wikiShell?.refresh();
        this.router.navigate(['/wikis', this.wiki().slug, 'articles', saved.id]);
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errorMessage.set(
          err.error?.detail || 'No se pudo guardar el artículo.',
        );
      },
    });
  }
}