import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ArticleImage } from '../../core/models/wiki.models';
import { ImageService } from '../../core/services/image';

@Component({
  selector: 'app-image-uploader',
  imports: [FormsModule],
  templateUrl: './image-uploader.html',
  styleUrl: './image-uploader.css',
})
export class ImageUploader {
  private readonly imageService = inject(ImageService);

  readonly wikiId = input.required<number>();
  readonly articleId = input<number | null>(null);
  readonly initialImages = input<ArticleImage[]>([]);

  readonly insertMarkdown = output<string>();

  readonly images = signal<ArticleImage[]>([]);
  readonly selectedFile = signal<File | null>(null);
  readonly caption = signal('');
  readonly uploading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly copiedId = signal<number | null>(null);

  constructor() {
    effect(() => {
      this.images.set(this.initialImages());
    });
  }

  onFileSelected(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    this.selectedFile.set(inputEl.files?.[0] ?? null);
    this.errorMessage.set(null);
  }

  onUpload(fileInput: HTMLInputElement): void {
    const file = this.selectedFile();
    if (!file) {
      return;
    }

    this.uploading.set(true);
    this.errorMessage.set(null);

    this.imageService
      .upload(this.wikiId(), file, {
        articleId: this.articleId(),
        caption: this.caption().trim(),
      })
      .subscribe({
        next: (created) => {
          this.images.update((list) => [created, ...list]);
          this.selectedFile.set(null);
          this.caption.set('');
          fileInput.value = '';
          this.uploading.set(false);
        },
        error: () => {
          this.errorMessage.set('No se pudo subir la imagen. Verifica el formato.');
          this.uploading.set(false);
        },
      });
  }

  onInsert(img: ArticleImage): void {
    this.insertMarkdown.emit(img.markdown_snippet);
  }

  async onCopy(img: ArticleImage): Promise<void> {
    try {
      await navigator.clipboard.writeText(img.markdown_snippet);
      this.copiedId.set(img.id);
      setTimeout(() => {
        if (this.copiedId() === img.id) {
          this.copiedId.set(null);
        }
      }, 1800);
    } catch {
      this.insertMarkdown.emit(img.markdown_snippet);
    }
  }

  onDelete(img: ArticleImage): void {
    if (!confirm('¿Eliminar esta imagen de la wiki?')) {
      return;
    }
    this.imageService.delete(img.id).subscribe({
      next: () => {
        this.images.update((list) => list.filter((item) => item.id !== img.id));
      },
      error: () => {
        this.errorMessage.set('No se pudo eliminar la imagen.');
      },
    });
  }
}