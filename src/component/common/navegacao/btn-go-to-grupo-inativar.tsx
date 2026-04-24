import { Link } from "react-router-dom";
import type { GrupoResponse } from "../../../common/interface/grupo";

type BtnGoToGrupoEditarParams = { grupo: GrupoResponse };

export function BtnGoToGrupoInativar({grupo}: Readonly<BtnGoToGrupoEditarParams>){
    return <Link to={`/grupo/inativar/${grupo.id}`} className="button-primary">Inativa</Link>
}