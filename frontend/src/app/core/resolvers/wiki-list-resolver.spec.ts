import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { wikiListResolver } from './wiki-list-resolver';

describe('wikiListResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => wikiListResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
