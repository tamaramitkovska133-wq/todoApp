import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToDoAppComponent } from './components/to-do-app/to-do-app';

describe('ToDoAppComponent', () => {
  let component: ToDoAppComponent;
  let fixture: ComponentFixture<ToDoAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToDoAppComponent], // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(ToDoAppComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});