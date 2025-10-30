import { describe, expect, test } from '@jest/globals';
import { isPalindrome } from './isPalindrome';

describe('palidrome', () => {

    test('return is true then information "Ana" ', () => {
        expect(isPalindrome('Ana')).toBe(true);
    })
    test('return is false the innformation "Antotnio" ', () => {
        expect(isPalindrome('Antonio')).toBe(false);
    })
    test('return is false the innformation "" ', () => {
        expect(isPalindrome('')).toBe(true);
    })

    test('return is false the innformation "João" ', () => {
        expect(isPalindrome('João')).toBe(false);
    })

    test('return is false the innformation "abc11452" ', () => {
        expect(isPalindrome('abc11452')).toBe(false);
    })


});