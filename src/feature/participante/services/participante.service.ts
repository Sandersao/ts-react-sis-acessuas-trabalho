import { like } from "@src/common/function/like";
import type {
  ParticipanteVinculoRequest,
  ParticipanteVinculoResponse,
} from "@src/feature/participante/dto/participante-vincular.dto";
import type { ParticipanteListarRequest } from "@src/feature/participante/dto/participante.listar.dto";
import { paginate } from "@src/shared/service/paginacao.service";
import {
  participanteListMock,
  participanteVinculoListMock,
} from "@src/volatile/mock/participante";

export async function participanteListar({
  grupoId,
  nome,
  cpf,
  pisNis,
  page = 1,
  perPage = 10,
}: ParticipanteListarRequest = {}) {
  let participanteList = [...(participanteListMock ?? [])];

  if (grupoId) {
    participanteList = participanteList.filter((p) =>
      participanteVinculoListMock
        .filter((pv) => pv.grupoId === grupoId)
        .map((pv) => pv.participanteId)
        .includes(p.id),
    );
  }

  if (nome) {
    participanteList = participanteList.filter((p) =>
      like(p.nome, `%${nome}%`),
    );
  }

  if (cpf) {
    participanteList = participanteList.filter((p) => p.cpf == `%${cpf}%`);
  }

  if (cpf) {
    participanteList = participanteList.filter(
      (p) => (p.pisNis = `%${pisNis}%`),
    );
  }

  return paginate(participanteList, page, perPage);
}

export async function participanteVinculoCriar(
  participanteList: ParticipanteVinculoRequest[],
): Promise<ParticipanteVinculoResponse[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(participanteList), 500);
  });
}
