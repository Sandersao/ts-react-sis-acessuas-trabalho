import { Link } from "react-router-dom"

type BtnGoToGrupoGerenciarParams = {id: string, label?: string}
export default function BtnGoToGrupoGerenciar ({id, label}: Readonly<BtnGoToGrupoGerenciarParams>) {
    label ??= 'Gerenciar'
    return <Link to={`/grupo/detalhar/${id}`}>{label}</Link>
}