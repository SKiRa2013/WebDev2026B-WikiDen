import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArticleEditorPage } from './article-editor-page';

describe('ArticleEditorPage', () => {
  let component: ArticleEditorPage;
  let fixture: ComponentFixture<ArticleEditorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleEditorPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleEditorPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
