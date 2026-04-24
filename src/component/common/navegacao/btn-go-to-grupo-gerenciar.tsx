import { Link } from "react-router-dom"

type BtnGoToGrupoGerenciarParams = {id: string, label?: string}
export default function BtnGoToGrupoGerenciar ({id, label}: Readonly<BtnGoToGrupoGerenciarParams>) {
    label ??= 'Detalhes'
    return <Link to={`/grupo/detalhar/${id}`} className="button-secondary">{label}</Link>
}