import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { wikiShellResolver } from './wiki-shell-resolver';

describe('wikiShellResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => wikiShellResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
