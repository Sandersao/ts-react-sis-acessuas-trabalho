import type { UUID } from "@src/common/function/make-uuid";
import { profissionalListMock } from "@src/volatile/mock/profissionais";

type ProfissionalListarPropos = {
  id?: UUID;
  corpoTecnico?: {
    coordenadorId: UUID;
    tecnicoNivelMedioId: UUID;
    tecnicoNivelSuperiorId: UUID;
  };
};

class ProfissionalService {
  async listar({ id, corpoTecnico }: ProfissionalListarPropos = {}) {
    let profissionalList = [...(profissionalListMock ?? [])];
    if (id) {
      profissionalList = profissionalList.filter((g) => g.id === id);
    }
    if (corpoTecnico) {
      const coordenadorFetch = profissionalListMock.find(
        (p) => p.id === corpoTecnico.coordenadorId
      );
      if (coordenadorFetch?.vinculo !== undefined) {
        coordenadorFetch.vinculo.vinculoTipo = "coordenador";
      }
      const tecnicoNivelMedioFetch = profissionalListMock.find(
        (p) => p.id === corpoTecnico.tecnicoNivelMedioId
      );
      if (tecnicoNivelMedioFetch?.vinculo !== undefined) {
        tecnicoNivelMedioFetch.vinculo.vinculoTipo = "medio";
      }
      const tecnicoNivelSuperiorFetch = profissionalListMock.find(
        (p) => p.id === corpoTecnico?.tecnicoNivelSuperiorId
      );
      if (tecnicoNivelSuperiorFetch?.vinculo !== undefined) {
        tecnicoNivelSuperiorFetch.vinculo.vinculoTipo = "superior";
      }
      profissionalList = [
        ...[
          coordenadorFetch,
          tecnicoNivelMedioFetch,
          tecnicoNivelSuperiorFetch,
        ].filter((t) => t !== undefined),
      ];
    }
    return profissionalList;
  }
}

let profissionalService: ProfissionalService;

export function makeProfissionalService() {
  profissionalService ??= new ProfissionalService();
  return profissionalService;
}
