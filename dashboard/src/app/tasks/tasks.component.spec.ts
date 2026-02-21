import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksComponent } from './tasks.component';
import { FormsModule } from '@angular/forms';

describe('TasksComponent', () => {
  let component: TasksComponent;
  let fixture: ComponentFixture<TasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TasksComponent);
    component = fixture.componentInstance;
  });

  it('should hide delete button for Viewer role', () => {
    component.userRole = 'Viewer';

    component.tasks = [
      { id: 1, title: 'Test Task', description: '', category: '' },
    ];

    fixture.detectChanges();

    const compiled = fixture.nativeElement;

    expect(compiled.textContent).not.toContain('Delete');
  });
});
