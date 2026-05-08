import { type UUID } from "@src/shared/type/uuid";
import type { ParticipanteVinculoRequest } from "@src/feature/participante/dto/participante-vincular.dto";
import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";
import { makeUuid } from "@src/common/function/make-uuid";

export function mapperParticipanteResponseToParticipanteVinculoRequest(
  grupoId: UUID,
  request: ParticipanteResponse
): ParticipanteVinculoRequest {
  return {
    participanteId: request.id ?? makeUuid(),
    grupoId: grupoId,
  };
}
