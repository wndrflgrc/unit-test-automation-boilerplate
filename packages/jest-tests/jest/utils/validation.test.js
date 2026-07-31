"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const validation_1 = require("./validation");
describe('Validator', () => {
    let validator;
    beforeEach(() => {
        validator = new validation_1.Validator();
    });
    describe('required validation', () => {
        beforeEach(() => {
            validator.addRule('username', validation_1.validators.required());
        });
        it('should pass with non-empty value', () => {
            expect(() => validator.validate({ username: 'john' })).not.toThrow();
        });
        it('should fail with empty string', () => {
            expect(() => validator.validate({ username: '' })).toThrow(AggregateError);
        });
        it('should fail with null', () => {
            expect(() => validator.validate({ username: null })).toThrow(AggregateError);
        });
        it('should fail with undefined', () => {
            expect(() => validator.validate({ username: undefined })).toThrow(AggregateError);
        });
    });
    describe('email validation', () => {
        beforeEach(() => {
            validator.addRule('email', validation_1.validators.email());
        });
        it('should accept valid emails', () => {
            const validEmails = [
                'user@example.com',
                'test.user@domain.co.uk',
                'a@b.c',
            ];
            validEmails.forEach((email) => {
                expect(() => validator.validate({ email })).not.toThrow();
            });
        });
        it('should reject invalid emails', () => {
            const invalidEmails = [
                'invalid',
                'user@',
                '@example.com',
                'user example@com',
            ];
            invalidEmails.forEach((email) => {
                expect(() => validator.validate({ email })).toThrow(AggregateError);
            });
        });
    });
    describe('length validation', () => {
        beforeEach(() => {
            validator
                .addRule('password', validation_1.validators.minLength(8))
                .addRule('password', validation_1.validators.maxLength(20));
        });
        it('should accept password within range', () => {
            expect(() => validator.validate({ password: 'secure123' })).not.toThrow();
        });
        it('should reject password too short', () => {
            expect(() => validator.validate({ password: 'short' })).toThrow(AggregateError);
        });
        it('should reject password too long', () => {
            expect(() => validator.validate({ password: 'thispasswordiswaytoolong' })).toThrow(AggregateError);
        });
    });
    describe('multiple field validation', () => {
        beforeEach(() => {
            validator
                .addRule('email', validation_1.validators.required())
                .addRule('email', validation_1.validators.email())
                .addRule('password', validation_1.validators.required())
                .addRule('password', validation_1.validators.minLength(8));
        });
        it('should validate all fields successfully', () => {
            expect(() => validator.validate({
                email: 'user@example.com',
                password: 'secure123',
            })).not.toThrow();
        });
        it('should collect all validation errors', () => {
            try {
                validator.validate({
                    email: 'invalid-email',
                    password: 'short',
                });
                fail('Should have thrown');
            }
            catch (error) {
                expect(error).toBeInstanceOf(AggregateError);
                expect(error.errors.length).toBe(2);
            }
        });
    });
    describe('custom validation', () => {
        it('should support custom validation rules', () => {
            validator.addRule('age', validation_1.validators.custom((value) => value >= 18, 'Must be 18 or older'));
            expect(() => validator.validate({ age: 25 })).not.toThrow();
            expect(() => validator.validate({ age: 16 })).toThrow(AggregateError);
        });
    });
    describe('chainable API', () => {
        it('should support method chaining', () => {
            const result = validator
                .addRule('field1', validation_1.validators.required())
                .addRule('field2', validation_1.validators.required())
                .addRule('field3', validation_1.validators.required());
            expect(result).toBe(validator);
        });
    });
});
