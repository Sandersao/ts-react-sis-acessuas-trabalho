import { like } from "@src/common/function/like";
import {
  participanteListMock,
  participanteVinculoListMock,
} from "@src/volatile/mock/participante";
import { makePaginacalService } from "@src/service/commun/paginacao.service";
import type { ParticipanteListarRequest } from "@src/service/participante/participante-listar.request";
import type {
  ParticipanteVinculoRequest,
  ParticipanteVinculoResponse,
} from "@src/service/participante/participante.response";

class ParticipanteService {
  private readonly paginacao = makePaginacalService();

  async listar({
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
          .includes(p.id)
      );
    }

    if (nome) {
      participanteList = participanteList.filter((p) =>
        like(p.nome, `%${nome}%`)
      );
    }

    if (cpf) {
      participanteList = participanteList.filter((p) => p.cpf == `%${cpf}%`);
    }

    if (cpf) {
      participanteList = participanteList.filter(
        (p) => (p.pisNis = `%${pisNis}%`)
      );
    }

    return this.paginacao.paginate(participanteList, page, perPage);
  }

  async vincular(
    participanteList: ParticipanteVinculoRequest[]
  ): Promise<ParticipanteVinculoResponse[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(participanteList), 500);
    });
  }
}

let participanteService: ParticipanteService;

export function makeParticipanteService() {
  participanteService ??= new ParticipanteService();
  return participanteService;
}
