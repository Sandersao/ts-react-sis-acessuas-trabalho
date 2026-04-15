import type { Params } from "react-router-dom";
import type { GrupoDetalharRequest } from "../interface/grupo";

export const grupoConverter = {
  useParamsParaGrupoDetalharRequest: (
    params: Readonly<Params<string>>
  ): GrupoDetalharRequest => {
    if (params["id"] === undefined) {
      throw new Error("Não foi possível recuperar o ID do grupo");
    }
    return { id: params["id"] };
  },
};
