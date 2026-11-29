import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  ChangeProposal,
  ProposalStatus,
  WikiShellData,
} from '../../../core/models/wiki.models';
import { AuthService } from '../../../core/services/auth';
import { ProposalService } from '../../../core/services/proposal';
import { DiffViewer } from '../../../shared/diff-viewer/diff-viewer';
import { WikiShell } from '../../wikis/wiki-shell/wiki-shell';

@Component({
  selector: 'app-proposal-detail-page',
  imports: [RouterLink, DatePipe, FormsModule, DiffViewer],
  templateUrl: './proposal-detail-page.html',
  styleUrl: './proposal-detail-page.css',
})
export class ProposalDetailPage {
  private readonly auth = inject(AuthService);
  private readonly proposalService = inject(ProposalService);
  private readonly router = inject(Router);
  private readonly wikiShell = inject(WikiShell, { optional: true });

  readonly wikiData = input.required<WikiShellData>();
  /** Cargado por proposalDetailResolver antes de activar la vista. */
  readonly proposal = input.required<ChangeProposal>();

  readonly currentProposal = signal<ChangeProposal | null>(null);
  readonly activeTab = signal<'diff' | 'preview'>('diff');
  readonly reviewNote = signal('');
  readonly processing = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  readonly wiki = computed(() => this.wikiShell?.wiki() ?? this.wikiData().wiki);
  readonly canManage = computed(() => this.auth.canManageWiki(this.wiki().owner));

  constructor() {
    effect(() => {
      this.currentProposal.set(this.proposal());
      this.errorMessage.set(null);
      this.successMessage.set(null);
      this.reviewNote.set('');
    });
  }

  onApprove(): void {
    const pr = this.currentProposal();
    if (!pr || pr.status !== 'pending') {
      return;
    }

    this.processing.set(true);
    this.errorMessage.set(null);

    this.proposalService.approve(pr.id, this.reviewNote().trim()).subscribe({
      next: (updated) => {
        this.currentProposal.set(updated);
        this.processing.set(false);
        this.successMessage.set(
          'Pull Request aprobado. Los cambios ya fueron aplicados al artículo.',
        );
        this.wikiShell?.refresh();
      },
      error: (err: HttpErrorResponse) => {
        this.processing.set(false);
        this.errorMessage.set(err.error?.detail || 'No se pudo aprobar la propuesta.');
      },
    });
  }

  onReject(): void {
    const pr = this.currentProposal();
    if (!pr || pr.status !== 'pending') {
      return;
    }

    this.processing.set(true);
    this.errorMessage.set(null);

    this.proposalService.reject(pr.id, this.reviewNote().trim()).subscribe({
      next: (updated) => {
        this.currentProposal.set(updated);
        this.processing.set(false);
        this.successMessage.set(
          'Pull Request rechazado. El artículo original no fue modificado.',
        );
        this.wikiShell?.refresh();
      },
      error: (err: HttpErrorResponse) => {
        this.processing.set(false);
        this.errorMessage.set(err.error?.detail || 'No se pudo rechazar la propuesta.');
      },
    });
  }

  onDelete(): void {
    const pr = this.currentProposal();
    if (!pr || !confirm(`¿Eliminar el registro del Pull Request #${pr.id}?`)) {
      return;
    }

    this.processing.set(true);
    this.proposalService.delete(pr.id).subscribe({
      next: () => {
        this.processing.set(false);
        this.wikiShell?.refresh();
        this.router.navigate(['/wikis', this.wiki().slug, 'proposals']);
      },
      error: () => {
        this.processing.set(false);
        this.errorMessage.set('No se pudo eliminar el Pull Request.');
      },
    });
  }

  statusLabel(status: ProposalStatus): string {
    switch (status) {
      case 'pending':
        return 'Pendiente de revisión';
      case 'approved':
        return 'Aprobada y aplicada';
      case 'rejected':
        return 'Rechazada';
    }
  }

  statusBadgeClass(status: ProposalStatus): string {
    switch (status) {
      case 'pending':
        return 'text-bg-warning';
      case 'approved':
        return 'text-bg-success';
      case 'rejected':
        return 'text-bg-danger';
    }
  }
}