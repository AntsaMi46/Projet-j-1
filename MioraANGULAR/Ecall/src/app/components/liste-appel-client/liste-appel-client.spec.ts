import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAppelClient } from './liste-appel-client';

describe('ListeAppelClient', () => {
  let component: ListeAppelClient;
  let fixture: ComponentFixture<ListeAppelClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeAppelClient],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeAppelClient);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
