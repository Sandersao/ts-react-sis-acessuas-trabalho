import { useEffect, useState } from "react";
import type { UUID } from "@src/shared/type/uuid";
import { grupoListar } from "../service/grupo.service";
import type { GrupoResponse } from "../dto/grupo-listar.dto";

type GrupoDetalharParams = { grupo?: GrupoResponse; grupoId?: UUID };

export default function GrupoDetalhar(props: Readonly<GrupoDetalharParams>) {
  const [grupoFromApi, setGrupoFromApi] = useState<GrupoResponse>();

  useEffect(() => {
    if (props?.grupoId !== undefined && props?.grupo === undefined) {
      
        grupoListar({ id: props.grupoId })
        .then((gl) => setGrupoFromApi(gl?.[0]))
        .catch((e) => console.error("Impossível carregar o grupo", e));
    }
  }, [props?.grupo, props?.grupoId]);

  const grupo = props.grupo ?? grupoFromApi

  return (
    <table>
      <tbody>
        <tr>
          <th>Código do grupo</th>
          <td>{grupo?.id}</td>
        </tr>
        <tr>
          <th>Vigência</th>
          <td>{grupo?.vigenciaId}</td>
        </tr>
        <tr>
          <th>Nome do grupo</th>
          <td>{grupo?.nome}</td>
        </tr>
        <tr>
          <th>Forma de execução</th>
          <td>{grupo?.orgaoExeucaoId === undefined ? "Direta" : "Indireta"}</td>
        </tr>
        <tr>
          <th>Estágio</th>
          <td>{grupo?.estagioId}</td>
        </tr>
      </tbody>
    </table>
  );
}
