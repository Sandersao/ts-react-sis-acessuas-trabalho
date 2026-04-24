import { Link } from "react-router-dom"

type BtnGoToGrupoCriar = { label?: string }
export default function BtnGoToGrupoCriar({ label }: Readonly<BtnGoToGrupoCriar>) {
    label ??='Criar'
    return <Link to="/grupo/criar" className="button-secondary">{label}</Link>
}