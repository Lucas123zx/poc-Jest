import { describe, expect, test } from '@jest/globals';
import { classifyNumber } from "./classifyNumber";

describe('classifyNumber', () => {
    test('Verificar se o retorno é zero', () => {
        expect(classifyNumber(0)).toBe('zero');
    })

    test('Verificar se o retorno é positivo', () => {
        expect(classifyNumber(1)).toBe('positive');
    })

    test('Verificar se o retorno é negativo', () => {
        expect(classifyNumber(-1)).toBe('negative');
    })

})
