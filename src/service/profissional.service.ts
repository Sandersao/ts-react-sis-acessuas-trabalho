import { profissionalListMock } from "../volatile/mock/profissionais";

type ProfissionalListarPropos = {
  id?: number;
  corpoTecnico?: {
    coordenadorId: number;
    tecnicoNivelMedioId: number;
    tecnicoNivelSuperiorId: number;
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
      if (coordenadorFetch !== undefined) {
        coordenadorFetch.vinculo = "coordenador";
      }
      const tecnicoNivelMedioFetch = profissionalListMock.find(
        (p) => p.id === corpoTecnico.tecnicoNivelMedioId
      );
      if (tecnicoNivelMedioFetch !== undefined) {
        tecnicoNivelMedioFetch.vinculo = "medio";
      }
      const tecnicoNivelSuperiorFetch = profissionalListMock.find(
        (p) => p.id === corpoTecnico?.tecnicoNivelSuperiorId
      );
      if (tecnicoNivelSuperiorFetch !== undefined) {
        tecnicoNivelSuperiorFetch.vinculo = "superior";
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
