import { type UUID } from "@src/shared/type/uuid";
import type { OficinaResponse } from "@src/feature/oficina/dto/oficina";
import { makeUuid } from "@src/common/function/make-uuid";

type generateOficinaProps = {
  id: UUID;
  grupoId: UUID;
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
    argumentoList: [],
    realizacaoData: realizacaoData,
    cargaHoraria: cargaHoraria,
    insercaoData: new Date(),
    insercaoResponsavelId: makeUuid(),
  };
}

const oficinaListMock: OficinaResponse[] = [];

if (oficinaListMock.length === 0) {
  let grupoId = makeUuid();
  for (let i = 1; i <= 100; i++) {
    if(i % 10 === 0){
      grupoId = makeUuid();
    }

    const cargaHoraria = Number.parseInt((Math.random() * 7).toString()) + 1;
    const dataExecucao = new Date(`2025-02-${Number.parseInt(((Math.random() * 27)+1).toString())}`)
    oficinaListMock.push(
      generateOficina({
        id: makeUuid(),
        grupoId: grupoId,
        nome: `Grupo ${i}`,
        cargaHoraria: cargaHoraria,
        realizacaoData: dataExecucao
      })
    );
  }
}

export { oficinaListMock };
