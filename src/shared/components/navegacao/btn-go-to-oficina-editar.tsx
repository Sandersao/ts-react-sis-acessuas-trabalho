import { Link } from "react-router-dom"
import type { OficinaResponse } from "@src/feature/oficina/dto/oficina"

type BtnGoToOficinaEditarParams = { oficina: OficinaResponse }
export default function BtnGoToOficinaEditar({ oficina }: Readonly<BtnGoToOficinaEditarParams>) {
    return <Link to={`/oficina/editar/${oficina.id}`}>Oficinas</Link>
}