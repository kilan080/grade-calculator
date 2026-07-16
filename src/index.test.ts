import { describe, it, expect } from 'vitest';
import  { calculateGrade } from './index';

describe('calculateGrade', () => {
    it('returns A for score 70% and above', () => {
        const result = calculateGrade(70, 100);
        expect(result.grade).toBe('A');
        expect(result.percentage).toBe(70);
    });

    it('throws an error if score is greater than total', () => {
        expect(() => calculateGrade(101, 100)).toThrow()
    })

    it('throws when total is 0', () => {
    expect(() => calculateGrade(5, 0)).toThrow();
    });

    it('returns exactly F 39%', () => {
        const result = calculateGrade(39, 100);
        expect(result.grade).toBe('F');
    });

    it('returns E for exactly the boundary at 40%', () => {
        const result = calculateGrade(40, 100);
        expect(result.grade).toBe('E');
    })

    it('works with custom scheme', () => {
        const customScheme = [
            { min: 90, grade: 'A' },
            { min: 80, grade: 'B' },
            { min: 0, grade: 'F' },
        ];
        const result = calculateGrade(85, 100, customScheme);
        expect(result.grade).toBe('B');
    })

})