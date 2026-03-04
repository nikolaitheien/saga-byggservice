import { useCallback } from "react";

type DraftData<T> = {
	values: T;
	timestamp: number;
};

/**
 * Hook to manage temporary form data in localStorage.
 * @param {string} key - The key for the localStorage object
 * @param {number} ttl - Time To Live (in milliseconds)
 */
export function useFormDraft<T>(key: string, ttl: number = 3_600_000) {
	const saveDraft = useCallback(
		(values: T) => {
			if (typeof window === "undefined") return;

			const data: DraftData<T> = { values, timestamp: Date.now() };
			localStorage.setItem(key, JSON.stringify(data));
		},
		[key],
	);

	const getDraft = useCallback((): T | null => {
		if (typeof window === "undefined") return null;

		const saved = localStorage.getItem(key);
		if (!saved) return null;

		try {
			const parsed = JSON.parse(saved) as DraftData<T>;
			const age = Date.now() - parsed.timestamp;

			if (age > ttl) {
				localStorage.removeItem(key);
				return null;
			}
			return parsed.values;
		} catch {
			localStorage.removeItem(key);
			return null;
		}
	}, [key, ttl]);

	const clearDraft = useCallback(() => {
		if (typeof window === "undefined") return;
		localStorage.removeItem(key);
	}, [key]);

	return { saveDraft, getDraft, clearDraft };
}
