import type { GrupoResponse } from "@src/feature/grupo/dto/grupo-listar.dto";
import { Link } from "react-router-dom";

type BtnGoToGrupoEditarParams = { grupo: GrupoResponse };

export function BtnGoToGrupoInativar({grupo}: Readonly<BtnGoToGrupoEditarParams>){
    return <Link to={`/grupo/inativar/${grupo.id}`} className="button-primary">Inativa</Link>
}