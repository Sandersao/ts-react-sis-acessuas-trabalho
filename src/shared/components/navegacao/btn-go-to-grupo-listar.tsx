import { Link } from "react-router-dom"

type BtnGoToGrupoListar = { label?: string }
export default function BtnGoToGrupoListar({ label }: Readonly<BtnGoToGrupoListar>) {
    label ??= 'Grupos'
    return <Link to="/grupo/listar" className="button-secondary">{label}</Link>
}