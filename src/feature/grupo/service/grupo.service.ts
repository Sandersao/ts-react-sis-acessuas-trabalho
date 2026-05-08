import { grupoListMock } from "@src/volatile/mock/grupo";
import type { GrupoCadastrarRequest } from "../dto/grupo-cadastrar.dto";
import type { GrupoResponse } from "../dto/grupo-listar.dto";
import { makeUuid } from "@src/common/function/make-uuid";

export async function grupoListar({ id }: { id?: string } = {}) {
  if (typeof id === "number") {
    id = (id as number).toString();
  }
  let grupoList = [...(grupoListMock ?? [])];
  if (id) {
    grupoList = grupoList.filter((g) => g.id === id);
  }
  return grupoList;
}

export async function grupoCadastrar(
  grupo: GrupoCadastrarRequest,
): Promise<GrupoResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: grupo.id,
        nome: grupo.nome,
        vigenciaId: grupo.vigenciaId!,
        estagioId: 1,
        coordenadorId: grupo.coordenadorId!,
        tecnicoNivelSuperiorId: grupo.tecnicoNivelSuperiorId!,
        tecnicoNivelMedioId: grupo.tecnicoNivelMedioId!,
        crasId: grupo.cras!.id!,
        registroInsercaoResponsavelId: makeUuid(),
        registroInsercao: new Date(),
        ...(grupo.orgaoExeucao?.id && {
          orgaoExeucaoId: grupo.orgaoExeucao.id,
        }),
      });
    }, 300);
  });
}
