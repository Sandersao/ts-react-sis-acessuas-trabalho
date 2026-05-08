import { makeUuid } from "@src/common/function/make-uuid";
import type {
  GrupoCadastrarRequest,
  GrupoResponse,
} from "@src/common/interface/grupo";
import { grupoListMock } from "@src/volatile/mock/grupo";

class GrupoService {
  async listar({ id }: { id?: string } = {}) {
    if (typeof id === "number") {
      id = (id as number).toString();
    }
    let grupoList = [...(grupoListMock ?? [])];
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
          crasId: grupo.cras!.id!,
          registroInsercaoResponsavelId: makeUuid(),
          registroInsercao: new Date(),
          ...(grupo.orgaoExeucao?.id && { orgaoExeucaoId: grupo.orgaoExeucao.id }),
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
