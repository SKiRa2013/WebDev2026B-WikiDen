import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { wikiProposalsResolver } from './wiki-proposals-resolver';

describe('wikiProposalsResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => wikiProposalsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
