import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';
import { articleDetailResolver } from './core/resolvers/article-detail-resolver';
import { proposalDetailResolver } from './core/resolvers/proposal-detail-resolver';
import { searchResolver } from './core/resolvers/search-resolver';
import { wikiImagesResolver } from './core/resolvers/wiki-images-resolver';
import { wikiListResolver } from './core/resolvers/wiki-list-resolver';
import { wikiProposalsResolver } from './core/resolvers/wiki-proposals-resolver';
import { wikiShellResolver } from './core/resolvers/wiki-shell-resolver';

import { ArticleDetailPage } from './features/articles/article-detail-page/article-detail-page';
import { ArticleEditorPage } from './features/articles/article-editor-page/article-editor-page';
import { LoginPage } from './features/auth/login-page/login-page';
import { RegisterPage } from './features/auth/register-page/register-page';
import { SearchResultsPage } from './features/home/search-results-page/search-results-page';
import { WikiListPage } from './features/home/wiki-list-page/wiki-list-page';
import { ProposalCreatePage } from './features/proposals/proposal-create-page/proposal-create-page';
import { ProposalDetailPage } from './features/proposals/proposal-detail-page/proposal-detail-page';
import { ProposalListPage } from './features/proposals/proposal-list-page/proposal-list-page';
import { WikiFormPage } from './features/wikis/wiki-form-page/wiki-form-page';
import { WikiShell } from './features/wikis/wiki-shell/wiki-shell';

export const routes: Routes = [
  {
    path: '',
    component: WikiListPage,
    resolve: { wikis: wikiListResolver },
    runGuardsAndResolvers: 'paramsOrQueryParamsChange',
  },
  {
    path: 'search',
    component: SearchResultsPage,
    resolve: { results: searchResolver },
    runGuardsAndResolvers: 'paramsOrQueryParamsChange',
  },
  {
    path: 'login',
    component: LoginPage,
  },
  {
    path: 'register',
    component: RegisterPage,
  },
  {
    path: 'wikis/new',
    component: WikiFormPage,
    canActivate: [authGuard],
  },
  {
    path: 'wikis/:slug',
    component: WikiShell,
    resolve: { wikiData: wikiShellResolver },
    children: [
      {
        path: '',
        component: ArticleDetailPage,
      },
      {
        path: 'settings',
        component: WikiFormPage,
        canActivate: [authGuard],
      },
      {
        path: 'articles/new',
        component: ArticleEditorPage,
        canActivate: [authGuard],
        resolve: { images: wikiImagesResolver },
      },
      {
        path: 'articles/:articleId',
        component: ArticleDetailPage,
        resolve: { article: articleDetailResolver },
      },
      {
        path: 'articles/:articleId/edit',
        component: ArticleEditorPage,
        canActivate: [authGuard],
        resolve: {
          article: articleDetailResolver,
          images: wikiImagesResolver,
        },
      },
      {
        path: 'articles/:articleId/propose',
        component: ProposalCreatePage,
        resolve: { article: articleDetailResolver },
      },
      {
        path: 'proposals',
        component: ProposalListPage,
        resolve: { proposals: wikiProposalsResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
      },
      {
        path: 'proposals/:proposalId',
        component: ProposalDetailPage,
        resolve: { proposal: proposalDetailResolver },
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];