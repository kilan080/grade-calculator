export interface GradeBand {
    min: number;
    grade: string;
}

export interface gradeResult {
    percentage: number;
    grade: string;
}

export const defaultScheme: GradeBand[] = [
    { min: 70, grade: 'A' },
    { min: 60, grade: 'B' },
    { min: 50, grade: 'C' },
    { min: 45, grade: 'D' },
    { min: 40, grade: 'E' },
    { min: 0, grade: 'F' },
];

export function calculateGrade(score: number, total: number, scheme: GradeBand[] = defaultScheme, options?: { round?: number}): gradeResult {
    if(total <= 0) {
        throw new Error('Total must be greater than 0');
    }
    if (score < 0) {
        throw new Error('score cannot be negative');
    }
    if(score > total) {
        throw new Error('score cannot be greater than total');
    }

    const percentage = (score / total) * 100;

    const sorted = [...scheme].sort((a, b) => b.min - a.min);
    const band = sorted.find(b => percentage >= b.min);

    const roundedPercentage = options?.round !== undefined
        ? Number(percentage.toFixed(options.round))
        : percentage
    

    return {
        percentage: roundedPercentage,
        grade: band ? band.grade : 'F',
    }
}