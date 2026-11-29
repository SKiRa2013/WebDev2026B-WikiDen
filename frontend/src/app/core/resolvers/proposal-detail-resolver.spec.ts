import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { proposalDetailResolver } from './proposal-detail-resolver';

describe('proposalDetailResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => proposalDetailResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
