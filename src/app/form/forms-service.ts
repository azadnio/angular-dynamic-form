import { Injectable } from '@angular/core';
import { Questionaires } from './types';

@Injectable({
  providedIn: 'root',
})
export class FormsService {

  constructor() { }

  getFormFields(): Questionaires[] {
    return [
      {
        sectionLabel: 'Personal Information',
        sectionName: 'personalInfo',
        questions: [
          {
            name: 'firstName',
            label: 'First Name',
            type: 'text',
            placeholder: 'Enter your first name',
            validatores: ['required'],
            errorMessages: {
              required: 'First name is required',
            },
          },
          {
            name: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'Enter your email',
            validatores: ['required', 'email'],
            errorMessages: {
              required: 'Email is required',
              email: 'Invalid email format',
            },
          },
          {
            name: 'country',
            label: 'Country',
            type: 'select',
            placeholder: 'Select your country',
            options: [
              { label: 'United States', value: 'us' },
              { label: 'Canada', value: 'ca' },
              { label: 'United Kingdom', value: 'uk' },
              { label: 'Germany', value: 'de' },
              { label: 'France', value: 'fr' },
            ],
            validatores: ['required'],
            errorMessages: {
              required: 'Country is required',
            },
          },
          {
            name: 'gender',
            label: 'Gender',
            type: 'radio',
            options: [
              { label: 'Male', value: 'male' },
              { label: 'Female', value: 'female' },
            ],
            validatores: ['required'],
            errorMessages: {
              required: 'Gender is required',
            },
          },
        ],
      },
      {
        sectionLabel: 'Account Details',
        sectionName: 'accountDetails',
        questions: [
          {
            name: 'username',
            label: 'Username',
            type: 'text',
            placeholder: 'Choose a username',
            validatores: ['required'],
            errorMessages: {
              required: 'Username is required',
            },
          },
          {
            name: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Enter your password',
            validatores: ['required', 'minLength:6'],
            errorMessages: {
              required: 'Password is required',
            },
          },
        ],
      },
      {
        sectionLabel: 'Preferences',
        sectionName: 'preferences',
        questions: [
          {
            name: 'newsletter',
            label: 'Subscribe to newsletter',
            type: 'checkbox',
            options: [
              { label: 'Yes', value: true },
            ],
            validatores: ['required'],
            errorMessages: {
              required: 'Subscription preference is required',
            },
          },
        ],
      },
      {
        sectionLabel: 'Feedback',
        sectionName: 'feedback',
        questions: [
          {
            name: 'comments',
            label: 'Additional Comments',
            type: 'textarea',
            placeholder: 'Enter your comments',
            validatores: ['required'],
            errorMessages: {
              required: 'Comments are required',
            },
          },
        ],
      },
    ];
  }
}