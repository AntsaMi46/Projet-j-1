import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAppelAdmin } from './liste-appel-admin';

describe('ListeAppelAdmin', () => {
  let component: ListeAppelAdmin;
  let fixture: ComponentFixture<ListeAppelAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeAppelAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeAppelAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
