import { Component, inject, linkedSignal, signal, computed } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsService } from './forms-service';
import { Questionaires } from './types';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-form',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule
  ],
  standalone: true,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-card appearance="raised" class="w-1/3 m-auto mt-16">
        <mat-card-header class="text-center">
          <mat-card-title>
            {{ currentSectionName() }}
          </mat-card-title>
          <mat-card-subtitle>
            <small class="text-gray-500">
            Step {{ navigationInfo().currentStep }} of {{ navigationInfo().totalSteps }}
            ({{ formProgress() | number:'1.0-0' }}% complete)
            </small>
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <section [formGroupName]="currentSection()?.sectionName || ''" class="mb-4 p-4">
            @for(question of currentQuestionaires().questions; track question.name) {
              @switch (question.type) {
                @case('text') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <input 
                      matInput 
                      type="text" 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}"
                    >
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('email') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <input 
                      matInput 
                      type="email" 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}"
                    >
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('password') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <input 
                      matInput 
                      type="password" 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}"
                    >
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('date') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <input 
                      matInput 
                      type="date" 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}"
                    >
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('number') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <input 
                      matInput 
                      type="number" 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}"
                    >
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('textarea') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <textarea 
                      matInput 
                      [formControlName]="question.name" 
                      placeholder="{{ question.placeholder }}" 
                      rows="10"
                    ></textarea>
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
                @case('checkbox') {
                  <div class="mb-3">
                    <mat-checkbox [formControlName]="question.name">{{ question.label }}</mat-checkbox>
                    @if(hasFieldError(question.name)) {
                      <div class="text-red-500 text-sm mt-1">{{ getFieldErrorMessage(question.name) }}</div>
                    }
                  </div>
                }
                @case('radio') {
                  <div class="mb-3">
                    <label class="form-label fw-semibold">{{ question.label }}</label>
                    <mat-radio-group [formControlName]="question.name" aria-label="Select an option">
                      @for(option of question.options; track option.value) {
                        <mat-radio-button [value]="option.value">{{ option.label }}</mat-radio-button>
                      }
                    </mat-radio-group>
                    @if(hasFieldError(question.name)) {
                      <div class="text-red-500 text-sm mt-1">{{ getFieldErrorMessage(question.name) }}</div>
                    }
                  </div>
                }
                @case('select') {
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ question.label }}</mat-label>
                    <mat-select [formControlName]="question.name">
                      @for(option of question.options; track option.value) {
                        <mat-option [value]="option.value">{{ option.label }}</mat-option>
                      }
                    </mat-select>
                    @if(hasFieldError(question.name)) {
                      <mat-error>{{ getFieldErrorMessage(question.name) }}</mat-error>
                    }
                  </mat-form-field>
                }
              }
              <div></div>
            }
          </section>
        </mat-card-content>
        <mat-card-actions class="flex justify-between p-4">
          <button 
            matButton 
            type="button" 
            (click)="previous()" 
            [disabled]="!navigationInfo().canGoBack"
          >
            Previous
          </button>
          
          @if(navigationInfo().isLastStep) {
            <button 
              mat-raised-button 
              color="primary" 
              type="submit"
              [disabled]="!currentSectionValidityState()"
            >
              Submit Form
            </button>
          } @else {
            <button 
              mat-raised-button 
              color="primary" 
              type="button" 
              (click)="next()"
              [disabled]="!currentSectionValidityState()"
            >
              Next
            </button>
          }
        </mat-card-actions>
      </mat-card>
    </form>
  `,
  styles: `
  `,
})
export class Form {
  private formsService = inject(FormsService);
  questionaires = signal<Questionaires[]>(this.formsService.getFormFields());

  form!: FormGroup;
  currentSectionIndex = signal(0);
  
  // Signal to trigger reactivity when form state changes
  private formStateChange = signal(0);

  ngOnInit() {
    this.initForm();
    
    // Subscribe to form value changes to trigger reactivity
    this.form.valueChanges.subscribe(() => {
      this.formStateChange.update(val => val + 1);
    });
  }

  // Helper method to navigate to a specific section (signal-based)
  goToSection(sectionIndex: number) {
    const totalSections = this.questionaires().length;
    if (sectionIndex >= 0 && sectionIndex < totalSections) {
      this.currentSectionIndex.set(sectionIndex);
    }
  }

  // Get current section info as signal
  getCurrentSectionInfo() {
    return computed(() => {
      const section = this.currentSection();
      const formSection = this.currentFormSection();
      return {
        section,
        formGroup: formSection,
        isValid: formSection?.valid || false,
        hasErrors: formSection ? !formSection.valid : false
      };
    });
  }

  submit() {
    if (this.form.valid) {
      console.log('Form submitted successfully:', this.form.value);
    } else {
      console.log('Form is invalid');
      this.markAllFormGroupsTouched();
    }
  }

  // Mark all form groups as touched to show all validation errors
  private markAllFormGroupsTouched(): void {
    Object.keys(this.form.controls).forEach(sectionName => {
      const section = this.form.get(sectionName) as FormGroup;
      if (section) {
        this.markFormGroupTouched(section);
      }
    });
  }

  currentSection = computed(() => {
    const sections = this.questionaires();
    const index = this.currentSectionIndex();
    return sections.length > 0 ? sections[index] : undefined;
  });

  currentFormSection = computed(() => {
    const section = this.currentSection();
    return section ? (this.form.get(section.sectionName) as FormGroup) : undefined;
  });

  currentSectionName = computed(() => {
    const section = this.currentSection();
    return section ? section.sectionLabel : '';
  });

  currentQuestionaires = computed(() => {
    const section = this.currentSection();
    return section ? section : { sectionName: '', sectionLabel: '', questions: [] };
  });

  isLastQuestion = computed(() => {
    return this.currentSectionIndex() === this.questionaires().length - 1;
  });

  // Method to check current section validity (not a computed signal because FormGroup.valid is not reactive)
  isCurrentSectionValid(): boolean {
    const currentSection = this.currentFormSection();
    return currentSection ? currentSection.valid : false;
  }

  // Computed signal that combines form state with section validity
  currentSectionValidityState = computed(() => {
    // This will make the computed reactive to form state changes
    this.formStateChange();
    const currentSection = this.currentFormSection();
    return currentSection ? currentSection.valid : false;
  });

  // Computed signal for overall form progress
  formProgress = computed(() => {
    const totalSections = this.questionaires().length;
    const currentIndex = this.currentSectionIndex();
    return totalSections > 0 ? ((currentIndex + 1) / totalSections) * 100 : 0;
  });

  // Computed signal to get navigation info (validation checked separately)
  navigationInfo = computed(() => {
    const currentIndex = this.currentSectionIndex();
    const totalSections = this.questionaires().length;
    return {
      currentStep: currentIndex + 1,
      totalSteps: totalSections,
      canGoBack: currentIndex > 0,
      canGoForward: currentIndex < totalSections - 1, // validation checked in template
      isLastStep: currentIndex === totalSections - 1
    };
  });

  previous() {
    if (this.currentSectionIndex() > 0) {
      this.currentSectionIndex.update(index => index - 1);
    }
  }

  next() {
    const currentSection = this.currentFormSection();
    console.log('Current Section:', currentSection);
    console.log('Current Section Valid:', currentSection?.valid);
    console.log('Current Section Errors:', currentSection?.errors);
    
    // Log individual control states
    if (currentSection) {
      Object.keys(currentSection.controls).forEach(key => {
        const control = currentSection.get(key);
        console.log(`Control ${key}:`, {
          value: control?.value,
          valid: control?.valid,
          errors: control?.errors,
          touched: control?.touched
        });
      });
    }

    if (!currentSection) {
      return;
    }

    // Mark all controls in current section as touched to show validation errors
    this.markFormGroupTouched(currentSection);
    console.log('Is Current Section Valid after marking touched?', this.isCurrentSectionValid());

    if (this.isCurrentSectionValid() && this.currentSectionIndex() < this.questionaires().length - 1) {
      this.currentSectionIndex.update(index => index + 1);
    } else {
      console.log('Cannot proceed to next section - validation failed');
    }
  }

  // Helper method to mark all controls in a form group as touched
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  // Method to check if a specific field has errors and is touched
  hasFieldError(fieldName: string): boolean {
    const currentSection = this.currentFormSection();
    const control = currentSection?.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }

  // Method to get error message for a specific field
  getFieldErrorMessage(fieldName: string): string {
    const currentSection = this.currentFormSection();
    const control = currentSection?.get(fieldName);

    if (control && control.errors && control.touched) {
      if (control.errors['required']) {
        return 'This field is required';
      }
      if (control.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (control.errors['minlength']) {
        return `Minimum length is ${control.errors['minlength'].requiredLength} characters`;
      }
      if (control.errors['maxlength']) {
        return `Maximum length is ${control.errors['maxlength'].requiredLength} characters`;
      }
    }
    return '';
  }

  initForm() {
    // Initialize the form group based on questionaires structure
    this.form = new FormGroup({});
    this.questionaires().forEach(questionSection => {
      let group: { [key: string]: FormControl } = {};

      questionSection.questions.forEach(question => {
        let validatores: ValidatorFn[] = [];
        if (question.validatores) {
          question.validatores.forEach(v => {
            if (v === 'required') {
              validatores.push(Validators.required);
            } else if (v.startsWith('minLength')) {
              const parts = v.split(':');
              if (parts.length === 2) {
                const minLength = parseInt(parts[1], 10);
                if (!isNaN(minLength)) {
                  validatores.push(Validators.minLength(minLength));
                }
              }
            } else if (v === 'email') {
              validatores.push(Validators.email);
            } else if (v.startsWith('maxLength')) {
              const parts = v.split(':');
              if (parts.length === 2) {
                const maxLength = parseInt(parts[1], 10);
                if (!isNaN(maxLength)) {
                  validatores.push(Validators.maxLength(maxLength));
                }
              }
            } else {
              console.warn(`Unsupported validator: ${v}`);
            }
          });
        }

        let defaultValue: string | boolean = '';
        if (question.type === 'checkbox') {
          defaultValue = false;
        }

        group[question.name] = new FormControl(defaultValue, validatores);
      });

      if (Object.keys(group).length > 0) {
        this.form.addControl(questionSection.sectionName, new FormGroup(group));
      }
    });
  }
}
