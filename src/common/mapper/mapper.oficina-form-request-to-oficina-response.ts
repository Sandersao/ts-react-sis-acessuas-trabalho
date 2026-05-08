import { makeUuid } from "@src/common/function/make-uuid";
import type { OficinaFormRequest, OficinaResponse } from "@src/common/interface/oficina";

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
