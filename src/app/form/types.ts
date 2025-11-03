type BaseFormField = {
    name: string;
    label: string;
    placeholder?: string;
    validatores?: any[];
    errorMessages?: { [key: string]: string };
};

type SelectionFormField = BaseFormField & {
    type: 'select' | 'radio' | 'checkbox';
    options: { label: string; value: any }[];
};

type InputFormField = BaseFormField & {
    type: 'text' | 'email' | 'password' | 'number' | 'date' | 'textarea';
};

export type FormField = SelectionFormField | InputFormField;

export type Questionaires = {
    sectionName: string;
    sectionLabel: string;
    questions: FormField[];
}

