import type { GrupoResponse } from "@src/feature/grupo/dto/grupo-listar.dto";
import { Link } from "react-router-dom";

type BtnGoToGrupoEditarParams = { grupo: GrupoResponse };

export function BtnGoToGrupoEditar({grupo}: Readonly<BtnGoToGrupoEditarParams>){
    return <Link to={`/grupo/editar/${grupo.id}`} className="button-primary">Editar</Link>
}