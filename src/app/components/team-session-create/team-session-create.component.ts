import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CoursesService, TeamSession } from '../../services/courses.service';

@Component({
  selector: 'app-team-session-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './team-session-create.component.html',
  styleUrl: './team-session-create.component.css'
})
export class TeamSessionCreateComponent {
  isSubmitting = false;
  errorMessage = '';
  form: FormGroup<{
    courseId: FormControl<string | null>;
    title: FormControl<string | null>;
    description: FormControl<string | null>;
    startDate: FormControl<string | null>;
    duration: FormControl<string | null>;
    teamsId: FormControl<string | null>;
    joinUrl: FormControl<string | null>;
    recordingUrl: FormControl<string | null>;
  }>;

  constructor(private fb: FormBuilder, private router: Router, private coursesService: CoursesService) {
    this.form = this.fb.nonNullable.group({
      courseId: this.fb.control('', { validators: [Validators.required] }),
      title: this.fb.control('', { validators: [Validators.required] }),
      description: this.fb.control('', { validators: [Validators.required] }),
      startDate: this.fb.control('', { validators: [Validators.required] }),
      duration: this.fb.control('', { validators: [Validators.required] }),
      teamsId: this.fb.control(''),
      joinUrl: this.fb.control(''),
      recordingUrl: this.fb.control('')
    });
  }

  hasError(controlName: string, errorCode: string): boolean {
    const control = this.form?.get(controlName);
    return !!control && control.touched && control.hasError(errorCode);
  }

  onSave(): void {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const payload: Partial<TeamSession> = {
      courseId: Number(v.courseId) || 0,
      title: v.title ?? '',
      description: v.description ?? '',
      startDate: v.startDate ?? '',
      duration: v.duration ?? '',
      teamsId: v.teamsId ?? '',
      joinUrl: v.joinUrl ?? '',
      recordingUrl: v.recordingUrl ?? ''
    };
    this.isSubmitting = true;
    this.coursesService.createTeamSession(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/']);
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to create team session';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
