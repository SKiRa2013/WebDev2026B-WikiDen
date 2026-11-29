import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProposalCreatePage } from './proposal-create-page';

describe('ProposalCreatePage', () => {
  let component: ProposalCreatePage;
  let fixture: ComponentFixture<ProposalCreatePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProposalCreatePage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProposalCreatePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
