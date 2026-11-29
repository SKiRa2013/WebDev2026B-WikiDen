import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WikiFormPage } from './wiki-form-page';

describe('WikiFormPage', () => {
  let component: WikiFormPage;
  let fixture: ComponentFixture<WikiFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WikiFormPage],
    }).compileComponents();

    fixture = TestBed.createComponent(WikiFormPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
