import { makeUuid } from "../common/function/makeUuid";
import type {
  GrupoCadastrarRequest,
  GrupoResponse,
} from "../common/interface/grupo";
import { grupoListMock } from "../volatile/mock/grupo";

class GrupoService {
  async listar({ id }: { id?: string } = {}) {
    if (typeof id === "number") {
      id = (id as number).toString();
    }
    let grupoList = [...(grupoListMock ?? [])];
    console.log(id, grupoList);
    if (id) {
      grupoList = grupoList.filter((g) => g.id === id);
    }
    return grupoList;
  }

  async cadastrar(grupo: GrupoCadastrarRequest): Promise<GrupoResponse> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: grupo.id!,
          nome: grupo.nome!,
          vigenciaId: grupo.vigenciaId!,
          estagioId: 1,
          coordenadorId: grupo.coordenadorId!,
          tecnicoNivelSuperiorId: grupo.tecnicoNivelSuperiorId!,
          tecnicoNivelMedioId: grupo.tecnicoNivelMedioId!,
          crasId: grupo.crasId!,
          registroInsercaoResponsavelId: makeUuid(),
          registroInsercao: new Date(),
          ...(grupo.orgaoExeucaoId && { orgaoExeucaoId: grupo.orgaoExeucaoId }),
        });
      }, 300);
    });
  }
}

let grupoService: GrupoService;

export function makeGrupoService() {
  grupoService ??= new GrupoService();
  return grupoService;
}
