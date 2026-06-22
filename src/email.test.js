import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractEmails, isValidEmail, getValidEmails, getUniqueValidEmails } from './email.js';

test('extractEmails returns emails from user objects', () => {
    const users = [
        { email: 'a@example.com' },
        { email: 'b@example.com' },
    ];
    assert.deepEqual(extractEmails(users), ['a@example.com', 'b@example.com']);
});

test('extractEmails returns empty array for non-array input', () => {
    assert.deepEqual(extractEmails(null), []);
    assert.deepEqual(extractEmails('not-an-array'), []);
});

test('isValidEmail validates email format', () => {
    assert.equal(isValidEmail('user@example.com'), true);
    assert.equal(isValidEmail('user+tag@example.co.uk'), true);
    assert.equal(isValidEmail('  user@example.com  '), true);
    assert.equal(isValidEmail('invalid-email'), false);
    assert.equal(isValidEmail('user@domain'), false);
    assert.equal(isValidEmail('a@b.c'), false);
    assert.equal(isValidEmail(123), false);
    assert.equal(isValidEmail('a'.repeat(250) + '@b.com'), false);
});

test('getValidEmails returns only valid emails', () => {
    const users = [
        { email: 'good@example.com' },
        { email: 'bad-email' },
        { email: 'also@good.org' },
    ];
    assert.deepEqual(getValidEmails(users), ['good@example.com', 'also@good.org']);
});

test('getValidEmails returns empty array for non-array input', () => {
    assert.deepEqual(getValidEmails(undefined), []);
});

test('getUniqueValidEmails returns unique valid emails only', () => {
    const users = [
        { email: 'good@example.com' },
        { email: 'good@example.com' },
        { email: 'bad-email' },
        { email: 'also@good.org' },
    ];
    assert.deepEqual(getUniqueValidEmails(users), ['good@example.com', 'also@good.org']);
});

test('getUniqueValidEmails returns empty array for non-array input', () => {
    assert.deepEqual(getUniqueValidEmails(null), []);
});
