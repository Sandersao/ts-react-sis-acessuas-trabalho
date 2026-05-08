import { makeUuid } from "@src/common/function/make-uuid";
import type { OficinaFormRequest, OficinaResponse } from "@src/feature/oficina/dto/oficina";

export function mapperOficinaFormRequestToOficinaResponse(
  request: OficinaFormRequest
): OficinaResponse {
  return {
    id: request.id ?? makeUuid(),
    grupoId: request.grupoId!,
    nome: request.nome!,
    realizacaoData: request.realizacaoData!,
    cargaHoraria: request.cargaHoraria ?? 0,
    argumentoList: request.argumentoList,
  };
}
