export function mapperRecordToArray<T = any>(record: Record<string, T>): T[] {
    return Object.values(record)
}