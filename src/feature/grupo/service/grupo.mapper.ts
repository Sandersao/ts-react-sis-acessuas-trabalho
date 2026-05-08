import type { Params } from "react-router-dom";
import type { GrupoDetalharRequest } from "../dto/grupo-detalhar.dto";
import type { UUID } from "@src/shared/type/uuid";

export function useParamsParaGrupoDetalharRequestMapper(
  params: Readonly<Params<string>>,
): GrupoDetalharRequest {
  const uuid = params["id"] as UUID;
  if (uuid === undefined) {
    throw new Error("Não foi possível recuperar o ID do grupo");
  }
  return { id: uuid };
}
