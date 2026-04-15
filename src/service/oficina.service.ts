import { makeUuid } from "../common/function/makeUuid";
import type {
  OficinaCadastroRequest,
  OficinaResponse,
} from "../common/interface/oficina";
import { oficinaListMock } from "../volatile/mock/oficina";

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
          oficinaList.map((o) => {
            return {
              id: o.id!,
              grupoId: o.grupoId!,
              nome: o.nome!,
              argumentoList: o.argumentoList!,
              realizacaoData: o.realizacaoData!,
              cargaHoraria: o.cargaHoraria!,
              insercaoData: new Date(),
              insercaoResponsavelId: makeUuid(),
            };
          })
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
