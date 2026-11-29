import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WikiShell } from './wiki-shell';

describe('WikiShell', () => {
  let component: WikiShell;
  let fixture: ComponentFixture<WikiShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WikiShell],
    }).compileComponents();

    fixture = TestBed.createComponent(WikiShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
