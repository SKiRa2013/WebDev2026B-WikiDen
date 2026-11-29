import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { wikiImagesResolver } from './wiki-images-resolver';

describe('wikiImagesResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => wikiImagesResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
