import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ChangeProposal, ProposalStatus } from '../models/wiki.models';
import { WikiService } from '../services/wiki';

export const wikiProposalsResolver: ResolveFn<ChangeProposal[]> = (route) => {
  const wikiService = inject(WikiService);
  const slug = route.paramMap.get('slug')!;
  const status = (route.queryParamMap.get('status') ?? '') as ProposalStatus | '';
  return wikiService.getProposals(slug, status).pipe(catchError(() => of([])));
};