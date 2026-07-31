export declare class ValidationError extends Error {
    field: string;
    constructor(field: string, message: string);
}
export interface ValidationRule {
    validate: (value: any) => boolean;
    message: string;
}
export declare const validators: {
    required: () => ValidationRule;
    email: () => ValidationRule;
    minLength: (length: number) => ValidationRule;
    maxLength: (length: number) => ValidationRule;
    custom: (validate: (value: any) => boolean, message: string) => ValidationRule;
};
export declare class Validator {
    private rules;
    addRule(field: string, rule: ValidationRule): this;
    validate(data: Record<string, any>): void;
}
