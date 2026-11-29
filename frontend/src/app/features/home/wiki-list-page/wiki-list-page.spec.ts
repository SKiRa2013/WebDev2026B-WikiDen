import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WikiListPage } from './wiki-list-page';

describe('WikiListPage', () => {
  let component: WikiListPage;
  let fixture: ComponentFixture<WikiListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WikiListPage],
    }).compileComponents();

    fixture = TestBed.createComponent(WikiListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
