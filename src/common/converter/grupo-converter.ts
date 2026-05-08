import type { Params } from "react-router-dom";
import type { GrupoDetalharRequest } from "@src/feature/grupo/dto/grupo-detalhar.dto";
import type { UUID } from "@src/shared/type/uuid";

export const grupoConverter = {
  useParamsParaGrupoDetalharRequest: (
    params: Readonly<Params<string>>
  ): GrupoDetalharRequest => {
    const uuid = params["id"] as UUID;
    if (uuid === undefined) {
      throw new Error("Não foi possível recuperar o ID do grupo");
    }
    return { id: uuid };
  },
};