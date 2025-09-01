export function loadState<T>(key: string): T | undefined {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return undefined;
		return JSON.parse(raw) as T;
	} catch {
		return;
	}
}

export function saveState<T>(key: string, state: T): void {
	try {
		localStorage.setItem(key, JSON.stringify(state));
	} catch {
		return;
	}
}
