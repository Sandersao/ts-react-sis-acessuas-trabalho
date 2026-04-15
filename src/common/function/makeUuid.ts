export type UUID = `${string}-${string}-${string}-${string}-${string}`

export function makeUuid(): UUID{
    return crypto.randomUUID();
}