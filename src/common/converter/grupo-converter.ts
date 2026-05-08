import type { Params } from "react-router-dom";
import type { GrupoDetalharRequest } from "@src/common/interface/grupo";
import type { UUID } from "@src/common/function/make-uuid";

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