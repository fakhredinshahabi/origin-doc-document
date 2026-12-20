import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewDoc } from './new-doc';

describe('NewDoc', () => {
  let component: NewDoc;
  let fixture: ComponentFixture<NewDoc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewDoc],
    }).compileComponents();

    fixture = TestBed.createComponent(NewDoc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
