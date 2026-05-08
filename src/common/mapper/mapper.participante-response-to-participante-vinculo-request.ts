import type { ParticipanteResponse, ParticipanteVinculoRequest } from "@src/common/../service/participante/participante.response";
import { makeUuid, type UUID } from "@src/common/function/make-uuid";

export function mapperParticipanteResponseToParticipanteVinculoRequest(
  grupoId: UUID,
  request: ParticipanteResponse
): ParticipanteVinculoRequest {
  return {
    participanteId: request.id ?? makeUuid(),
    grupoId: grupoId,
  };
}
