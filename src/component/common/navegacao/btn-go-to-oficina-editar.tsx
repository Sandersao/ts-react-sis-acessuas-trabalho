import { Link } from "react-router-dom"
import type { OficinaResponse } from "../../../common/interface/oficina"

type BtnGoToOficinaEditarParams = { oficina: OficinaResponse }
export default function BtnGoToOficinaEditar({ oficina }: Readonly<BtnGoToOficinaEditarParams>) {
    return <Link to={`/oficina/editar/${oficina.id}`}>Oficinas</Link>
}