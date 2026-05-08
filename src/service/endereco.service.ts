import { cidadeListMock, estadoListMock } from "@src/volatile/mock/localizacao";

type FiltroIBGE = { estadoIbge?: number };

class EnderecoService {
  async listarEstado({ estadoIbge }: FiltroIBGE = {}) {
    let estadoList = [...(estadoListMock ?? [])];
    if (estadoIbge) {
      estadoList = estadoList.filter((e) => e.ibge === estadoIbge);
    }
    return estadoList;
  }

    async listarCidade({ estadoIbge }: FiltroIBGE = {}) {      
    if (!estadoIbge) {
      return [];
    }

    let cidadeList = cidadeListMock ?? [];
    cidadeList = cidadeList.filter((c) => c.ufIbge === estadoIbge);
    return cidadeList;
  }

}

let enderecoService: EnderecoService;

export function makeEnderecoService() {
  enderecoService ??= new EnderecoService();
  return enderecoService;
}
