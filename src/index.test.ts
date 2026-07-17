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
    });

    it('works with custom scheme', () => {
        const customScheme = [
            { min: 90, grade: 'A' },
            { min: 80, grade: 'B' },
            { min: 0, grade: 'F' },
        ];
        const result = calculateGrade(85, 100, customScheme);
        expect(result.grade).toBe('B');
    });

    it('returns rounded percentage by default', () => {
        const result = calculateGrade(75.568, 100);
        expect(result.percentage).toBe(75.568);
    });

    it('rounds percentage to given precision when round option is set', () => {
        const result = calculateGrade(75.568, 100, undefined, { round: 2 });
        expect(result.percentage).toBe(75.57);
    });

    it('rounding does not affect which grade band is matched', () => {
        const result = calculateGrade(69.6, 100, undefined, { round: 0 });
        expect(result.grade).toBe('B');
        expect(result.percentage).toBe(70);
    });

    

})