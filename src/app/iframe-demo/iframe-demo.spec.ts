import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IframeDemo } from './iframe-demo';

describe('IframeDemo', () => {
  let component: IframeDemo;
  let fixture: ComponentFixture<IframeDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IframeDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(IframeDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
