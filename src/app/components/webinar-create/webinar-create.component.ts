import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CoursesService, Webinar } from '../../services/courses.service';

@Component({
  selector: 'app-webinar-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './webinar-create.component.html',
  styleUrl: './webinar-create.component.css'
})
export class WebinarCreateComponent {
  isSubmitting = false;
  errorMessage = '';
  form: FormGroup<{
    title: FormControl<string | null>;
    speaker: FormControl<string | null>;
    teamChatLink: FormControl<string | null>;
    image: FormControl<string | null>;
    description: FormControl<string | null>;
    webinarDate: FormControl<string | null>;
  }>;

  constructor(private fb: FormBuilder, private router: Router, private coursesService: CoursesService) {
    this.form = this.fb.nonNullable.group({
      title: this.fb.control('', { validators: [Validators.required] }),
      speaker: this.fb.control('', { validators: [Validators.required] }),
      teamChatLink: this.fb.control(''),
      image: this.fb.control(''),
      description: this.fb.control('', { validators: [Validators.required] }),
      webinarDate: this.fb.control('', { validators: [Validators.required] })
    });
  }

  get imagePreview(): string | null {
    const value = this.form.get('image')?.value;
    return value && value.trim() ? value.trim() : null;
  }

  hasError(controlName: string, errorCode: string): boolean {
    const control = this.form?.get(controlName);
    return !!control && control.touched && control.hasError(errorCode);
  }

  onSave(): void {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const payload: Partial<Webinar> = {
      title: v.title ?? '',
      speaker: v.speaker ?? '',
      teamChatLink: v.teamChatLink ?? '',
      image: v.image ?? '',
      description: v.description ?? '',
      webinarDate: v.webinarDate ?? ''
    };
    this.isSubmitting = true;
    this.coursesService.createWebinar(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/']);
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to create webinar';
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
