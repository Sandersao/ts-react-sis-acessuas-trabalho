import type {
  OficinaCadastroRequest,
  OficinaResponse,
} from "@src/feature/oficina/dto/oficina";
import { oficinaListMock } from "@src/volatile/mock/oficina";

class OficinaService {
  async listar({ grupoId }: { grupoId?: string } = {}) {
    let oficinaList = [...(oficinaListMock ?? [])];
    if (grupoId) {
      oficinaList = oficinaList.filter((g) => g.grupoId === grupoId);
    }
    return oficinaList;
  }

  async cadastrar(
    oficinaList: OficinaCadastroRequest[]
  ): Promise<OficinaResponse[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(
          /** @todo Understand and correct this cast problem */
          oficinaList.map((o) => ({
              id: o.id!,
              grupoId: o.grupoId!,
              nome: o.nome!,
              argumentoList: o.argumentoList!,
              realizacaoData: o.realizacaoData!,
              cargaHoraria: o.cargaHoraria!,
            } as OficinaResponse)
          )
        );
      }, 200);
    });
  }
}

let oficinaService: OficinaService;

export function makeOficinaService() {
  oficinaService ??= new OficinaService();
  return oficinaService;
}
