import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ChangeProposal } from '../models/wiki.models';
import { ProposalService } from '../services/proposal';

export const proposalDetailResolver: ResolveFn<ChangeProposal> = (route) => {
  const proposalService = inject(ProposalService);
  const router = inject(Router);
  const proposalId = Number(route.paramMap.get('proposalId'));
  const slug = route.paramMap.get('slug');

  return proposalService.getById(proposalId).pipe(
    catchError(() =>
      of(
        new RedirectCommand(
          router.parseUrl(slug ? `/wikis/${slug}/proposals` : '/'),
        ),
      ),
    ),
  );
};