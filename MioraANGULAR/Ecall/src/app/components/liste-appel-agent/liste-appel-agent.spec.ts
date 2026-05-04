import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAppelAgent } from './liste-appel-agent';

describe('ListeAppelAgent', () => {
  let component: ListeAppelAgent;
  let fixture: ComponentFixture<ListeAppelAgent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeAppelAgent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeAppelAgent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
