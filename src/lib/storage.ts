export function getLocalStorage<T>(key: string, minimal: T): T {
    if (typeof window === 'undefined') return minimal;
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : minimal;
}

export function setLocalStorage<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
}
