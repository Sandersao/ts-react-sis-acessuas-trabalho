export class Cache<T = unknown[]> {
  private _data: Record<string, T> = {};
  private readonly timestamp = 0;
  private _CACHE_TIME = 1000 * 60 * 5;

  constructor() {
    this._data = {};
  }

  set cacheTime(value: number) {
    this._CACHE_TIME = value;
  }

  getData(key: string|number = ""): T {
    return this._data[key.toString()];
  }

  setData(value: T, key: string|number = "") {
    this._data[key.toString()] = value;
  }

  isValid(key: string|number = '') {
    const now = Date.now();
    return this.getData(key) && now - this.timestamp < this._CACHE_TIME;
  }
}
