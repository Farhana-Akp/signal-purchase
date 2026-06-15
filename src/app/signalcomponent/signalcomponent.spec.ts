import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Signalcomponent } from './signalcomponent';

describe('Signalcomponent', () => {
  let component: Signalcomponent;
  let fixture: ComponentFixture<Signalcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Signalcomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Signalcomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
