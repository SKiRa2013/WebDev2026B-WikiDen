import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ChangeProposal,
  ProposalStatus,
  WikiShellData,
} from '../../../core/models/wiki.models';
import { WikiShell } from '../../wikis/wiki-shell/wiki-shell';

@Component({
  selector: 'app-proposal-list-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './proposal-list-page.html',
  styleUrl: './proposal-list-page.css',
})
export class ProposalListPage {
  private readonly wikiShell = inject(WikiShell, { optional: true });

  readonly wikiData = input.required<WikiShellData>();
  /** Cargado por wikiProposalsResolver al entrar o cambiar ?status=. */
  readonly proposals = input.required<ChangeProposal[]>();
  readonly status = input<ProposalStatus | '' | undefined>();

  readonly wiki = computed(() => this.wikiShell?.wiki() ?? this.wikiData().wiki);
  readonly activeStatus = computed(() => this.status() ?? '');

  statusLabel(status: ProposalStatus): string {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'approved':
        return 'Aprobada';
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