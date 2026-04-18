export class ValidationError extends Error {
  constructor(
    public field: string,
    message: string,
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

export interface ValidationRule {
  validate: (value: any) => boolean;
  message: string;
}

export const validators = {
  required: (): ValidationRule => ({
    validate: (value) => value !== null && value !== undefined && value !== '',
    message: 'Field is required',
  }),

  email: (): ValidationRule => ({
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: 'Invalid email format',
  }),

  minLength: (length: number): ValidationRule => ({
    validate: (value) => String(value).length >= length,
    message: `Minimum length is ${length}`,
  }),

  maxLength: (length: number): ValidationRule => ({
    validate: (value) => String(value).length <= length,
    message: `Maximum length is ${length}`,
  }),

  custom: (
    validate: (value: any) => boolean,
    message: string,
  ): ValidationRule => ({
    validate,
    message,
  }),
};

export class Validator {
  private rules: Map<string, ValidationRule[]> = new Map();

  addRule(field: string, rule: ValidationRule): this {
    if (!this.rules.has(field)) {
      this.rules.set(field, []);
    }
    this.rules.get(field)!.push(rule);
    return this;
  }

  validate(data: Record<string, any>): void {
    const errors: ValidationError[] = [];

    for (const [field, fieldRules] of this.rules) {
      const value = data[field];
      for (const rule of fieldRules) {
        if (!rule.validate(value)) {
          errors.push(new ValidationError(field, rule.message));
        }
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, 'Validation failed');
    }
  }
}
