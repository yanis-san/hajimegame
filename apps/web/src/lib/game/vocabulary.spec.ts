import type { ResultRow } from '@hajime/protocol';
import { describe, expect, it } from 'vitest';
import { bestVocabulary } from './vocabulary';

const row = (id: string, place: number, score: number, words: number): ResultRow => ({
	player_id: id,
	name: id.toUpperCase(),
	avatar: 0,
	place,
	score,
	words,
	longest: ''
});

describe('best vocabulary', () => {
	it('goes to the most points, even when that player was out first', () => {
		const rows = [row('a', 1, 20, 2), row('b', 2, 120, 9), row('c', 3, 40, 4)];
		expect([...bestVocabulary(rows)]).toEqual(['b']);
	});

	it('is decided by the number of words when the points are equal', () => {
		const rows = [row('a', 1, 50, 3), row('b', 2, 50, 5)];
		expect([...bestVocabulary(rows)]).toEqual(['b']);
	});

	it('is shared by players who are equal on both', () => {
		const rows = [row('a', 1, 50, 4), row('b', 2, 50, 4), row('c', 3, 10, 1)];
		expect([...bestVocabulary(rows)].sort()).toEqual(['a', 'b']);
	});

	it('goes to nobody when nobody scored', () => {
		expect(bestVocabulary([row('a', 1, 0, 0), row('b', 2, 0, 0)]).size).toBe(0);
		expect(bestVocabulary([]).size).toBe(0);
	});
});
