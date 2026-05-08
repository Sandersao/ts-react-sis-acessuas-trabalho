import { Link } from "react-router-dom";
import type { GrupoResponse } from "@src/common/interface/grupo";

type BtnGoToGrupoEditarParams = { grupo: GrupoResponse };

export function BtnGoToGrupoEditar({grupo}: Readonly<BtnGoToGrupoEditarParams>){
    return <Link to={`/grupo/editar/${grupo.id}`} className="button-primary">Editar</Link>
}