"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Validator = exports.validators = exports.ValidationError = void 0;
class ValidationError extends Error {
    constructor(field, message) {
        super(message);
        this.field = field;
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
exports.validators = {
    required: () => ({
        validate: (value) => value !== null && value !== undefined && value !== '',
        message: 'Field is required',
    }),
    email: () => ({
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Invalid email format',
    }),
    minLength: (length) => ({
        validate: (value) => String(value).length >= length,
        message: `Minimum length is ${length}`,
    }),
    maxLength: (length) => ({
        validate: (value) => String(value).length <= length,
        message: `Maximum length is ${length}`,
    }),
    custom: (validate, message) => ({
        validate,
        message,
    }),
};
class Validator {
    constructor() {
        this.rules = new Map();
    }
    addRule(field, rule) {
        if (!this.rules.has(field)) {
            this.rules.set(field, []);
        }
        this.rules.get(field).push(rule);
        return this;
    }
    validate(data) {
        const errors = [];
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
exports.Validator = Validator;
