import { cidadeListMock, estadoListMock } from "../volatile/mock/localizacao";

type FiltroIBGE = { ibge?: string };

class EnderecoService {
  async listarEstado({ ibge }: FiltroIBGE = {}) {
    let estadoList = [...(estadoListMock ?? [])];
    if (ibge) {
      estadoList = estadoList.filter((c) => c.ibge === ibge);
    }
    return estadoList;
  }

    async listarCidade({ ibge }: FiltroIBGE = {}) {
    if (!ibge) {
      return [];
    }
    let cidadeList = cidadeListMock ?? [];
    cidadeList = cidadeList.filter((c) => c.ufIbge === ibge);
    return cidadeList;
  }

}

let enderecoService: EnderecoService;

export function makeEnderecoService() {
  enderecoService ??= new EnderecoService();
  return enderecoService;
}
