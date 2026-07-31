"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMockError = exports.createMockResponse = void 0;
const createMockResponse = (data, status = 200) => ({
    status,
    data,
    headers: { 'content-type': 'application/json' },
});
exports.createMockResponse = createMockResponse;
const createMockError = (message, status = 500) => {
    const error = new Error(message);
    error.status = status;
    return error;
};
exports.createMockError = createMockError;
