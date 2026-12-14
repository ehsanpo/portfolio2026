export const CAREER_START_YEAR = 2012;

export function getYearsOfExperience(now: Date = new Date()): number {
	return Math.max(14, now.getFullYear() - CAREER_START_YEAR);
}
