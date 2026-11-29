import { Component, computed, input } from '@angular/core';
import { DiffLine } from '../../core/models/wiki.models';

@Component({
  selector: 'app-diff-viewer',
  imports: [],
  templateUrl: './diff-viewer.html',
  styleUrl: './diff-viewer.css',
})
export class DiffViewer {
  readonly diff = input.required<DiffLine[]>();
  readonly emptyMessage = input('No hay cambios en el contenido Markdown.');

  readonly additionsCount = computed(
    () => this.diff().filter((line) => line.type === 'add').length,
  );

  readonly deletionsCount = computed(
    () => this.diff().filter((line) => line.type === 'remove').length,
  );
}