export class PaginacalService {
  paginate<T>(data: T[], page: number, perPage: number): T[] {
    const start = (page - 1) * perPage;
    const end = start + perPage;

    return data.slice(start, end);
  }
}

let paginacalService: PaginacalService;

export function makePaginacalService() {
  paginacalService ??= new PaginacalService();
  return paginacalService;
}