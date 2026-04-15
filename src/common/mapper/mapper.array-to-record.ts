export function mapperArrayToRecord<T = any>(array: T[]): Record<string, T>{
    return array.reduce<Record<string, T>>((acc, item, index) => {
      acc[index] = item;
      return acc;
    }, {})
}