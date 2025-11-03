# Angular Dynamic Form Application

A sophisticated multi-step form application built with Angular 18+ and Angular Material that demonstrates dynamic form generation, validation, and user-friendly navigation.

## 🚀 Features

### Dynamic Form Generation
- **Configuration-driven forms** - Forms are generated dynamically from JSON configuration
- **Multi-step wizard** - Navigate through different sections sequentially
- **Type-safe form structure** - Strongly typed form fields and validation rules

### Supported Form Elements
- **Text inputs** - Standard text, email, password, number, date
- **Textarea** - Multi-line text input for comments/feedback
- **Select dropdowns** - Country selection and other options
- **Radio buttons** - Gender selection with proper Material Design styling
- **Checkboxes** - Newsletter subscription and preferences

### Advanced Validation
- **Real-time validation** - Instant feedback as users type
- **Section-based validation** - Must complete current section before proceeding
- **Custom error messages** - Contextual validation messages
- **Required field indicators** - Clear visual cues for mandatory fields
- **Email format validation** - Built-in email pattern checking
- **Length validation** - Minimum and maximum character limits

### User Experience
- **Material Design** - Clean, modern UI using Angular Material components
- **Responsive layout** - Works seamlessly on desktop and mobile
- **Progress indication** - Clear section navigation with Previous/Next buttons
- **Form state management** - Preserves user input across sections
- **Disabled state management** - Next button disabled until section is valid

## 🏗️ Architecture

### Form Sections
1. **Personal Information** - Name, email, country, gender
2. **Account Details** - Username, password with security requirements
3. **Preferences** - Newsletter subscription options
4. **Feedback** - Additional comments and suggestions

### Technical Stack
- **Angular 18+** - Latest Angular framework with standalone components
- **Angular Material** - Material Design component library
- **Reactive Forms** - Form handling with FormGroup and FormControl
- **TypeScript** - Strongly typed development
- **Tailwind CSS** - Utility-first CSS framework for styling
- **RxJS** - Reactive programming with Signals

### Key Components
- `Form` - Main form component with multi-step logic
- `FormsService` - Centralized form configuration management
- `types.ts` - TypeScript interfaces for type safety

## 🛠️ Development Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd angular-dynamic-form

# Install dependencies
npm install

# Start development server
ng serve
```

### Development Server
Navigate to `http://localhost:4200/` to view the application. The app will automatically reload when you make changes.

## 🎯 Usage

1. **Fill Personal Information** - Enter your basic details
2. **Set Account Details** - Create username and secure password
3. **Choose Preferences** - Select your communication preferences
4. **Provide Feedback** - Add any additional comments
5. **Submit** - Review and submit your complete form

## 🧪 Form Configuration

Forms are easily configurable through the `FormsService`. Each section contains:

```typescript
{
  section: 'Section Name',
  questions: [
    {
      name: 'fieldName',
      label: 'Display Label',
      type: 'text' | 'email' | 'select' | 'radio' | 'checkbox' | 'textarea',
      placeholder: 'Placeholder text',
      validatores: ['required', 'email', 'minLength:6'],
      errorMessages: {
        required: 'This field is required'
      }
    }
  ]
}
```

## 🔧 Customization

- **Add new form fields** - Extend the configuration in `FormsService`
- **Custom validators** - Add new validation rules in the form initialization
- **Styling modifications** - Customize Material theme or Tailwind classes
- **New input types** - Extend the switch statement in the form template

## 📦 Build & Deploy

```bash
# Build for production
ng build --prod

# Build output will be in dist/ directory
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For questions or support, please open an issue in the repository or contact the development team.
