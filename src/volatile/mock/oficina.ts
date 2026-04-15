import type { OficinaResponse } from "../../common/interface/oficina";

type generateOficinaProps = {
  id: number;
  grupoId: number;
  nome: string;
  realizacaoData: Date;
  cargaHoraria: number;
};

function generateOficina({
  id,
  grupoId,
  nome,
  realizacaoData,
  cargaHoraria,
}: generateOficinaProps): OficinaResponse {
  return {
    id: id,
    grupoId: grupoId,
    nome: nome,
    argumentoOutros: [],
    realizacaoData: realizacaoData,
    cargaHoraria: cargaHoraria,
    insercaoData: new Date(),
    insercaoResponsavelId: 1,
  };
}

const oficinaListMock: OficinaResponse[] = [];

if (oficinaListMock.length === 0) {
  for (let i = 1; i <= 100; i++) {
    const grupoId = Number.parseInt((i / 10).toString());
    const cargaHoraria = Number.parseInt((Math.random() * 7).toString()) + 1;
    const dataExecucao = new Date(`2025-02-${Number.parseInt(((Math.random() * 27)+1).toString())}`)
    oficinaListMock.push(
      generateOficina({
        id: i,
        grupoId: grupoId,
        nome: `Grupo ${i}`,
        cargaHoraria: cargaHoraria,
        realizacaoData: dataExecucao
      })
    );
  }
}

export { oficinaListMock };
