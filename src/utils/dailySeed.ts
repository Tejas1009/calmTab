export function pickDaily<T>(items: T[], date = new Date()): T {
    // deterministic pick for a given day
    const seed = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    const idx = Math.abs(hash32(seed.toString())) % items.length
    return items[idx]
}


// simple 32-bit hash fn
function hash32(str: string) {
    let h = 2166136261 >>> 0
    for (let i = 0; i < str.length; i++) {
        h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0
    }
    return h
}
