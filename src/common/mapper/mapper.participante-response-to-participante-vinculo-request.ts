import type { ParticipanteResponse, ParticipanteVinculoRequest } from "../../service/participante/participante.response";
import { makeUuid, type UUID } from "../function/makeUuid";

export function mapperParticipanteResponseToParticipanteVinculoRequest(
  grupoId: UUID,
  request: ParticipanteResponse
): ParticipanteVinculoRequest {
  return {
    participanteId: request.id ?? makeUuid(),
    grupoId: grupoId,
  };
}
