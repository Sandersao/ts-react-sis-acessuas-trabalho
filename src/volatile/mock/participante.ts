import { makeRange } from "@src/common/function/make-range";
import type { ParticipanteVinculoResponse } from "@src/feature/participante/dto/participante-vincular.dto";
import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";

type generateParticipanteProps = {
  id: number;
  nome: string;
};

function generateParticipante({
  id,
  nome,
}: generateParticipanteProps): ParticipanteResponse {
  const nascimentoDataString = `${Number.parseInt((2000 + (Math.random() * 20 + 1)).toString())}-02-${((Math.random() * 27 + 1)).toFixed(0)
        .toString()
        .padStart(2, "0")}`
        
  return {
    id: id,
    nome: nome,
    nascimentoData: new Date(nascimentoDataString),
    cpf: '12345678909',
    pisNis: '12345678909',
  };
}

const participanteListMock: ParticipanteResponse[] = [];

if (participanteListMock.length === 0) {
  const range = makeRange(100)
  for (const i in range) {
      participanteListMock.push(
      generateParticipante({
        id: Number.parseInt(i),
        nome: `Pessoa ${i}`,
      })
    );
  }
}

function generateParticipanteVinculo({
  participanteId,
  grupoId,
}: {participanteId: number, grupoId: string}): ParticipanteVinculoResponse {
  return {
    participanteId: participanteId,
    grupoId: grupoId,
  };
}

const participanteVinculoListMock: ParticipanteVinculoResponse[] = []

if (participanteVinculoListMock.length === 0) {
  const range = makeRange(100)
  for (const i in range) {
    const grupoId = (Number.parseInt((Number.parseInt(i)/10).toString())+1).toString()
      participanteVinculoListMock.push(
      generateParticipanteVinculo({
        participanteId: Number.parseInt(i),
        grupoId: grupoId,
      })
    );
  }
}

export { participanteListMock, participanteVinculoListMock};