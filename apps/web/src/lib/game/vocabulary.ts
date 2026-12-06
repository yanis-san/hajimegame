import type { ResultRow } from '@hajime/protocol';

/**
 * Who has the best vocabulary of a game without a clock: the most points, then the most words. Those points come
 * from the speed, the difficulty and the length of the words, not from surviving, so this is a title of its own next
 * to the win. Several players share it when they are equal on both; nobody has it when nobody scored.
 */
export function bestVocabulary(rows: readonly ResultRow[]): Set<string> {
	const top = [...rows].sort((a, b) => b.score - a.score || b.words - a.words)[0];
	if (!top || top.score <= 0) return new Set();
	return new Set(
		rows.filter((r) => r.score === top.score && r.words === top.words).map((r) => r.player_id)
	);
}
