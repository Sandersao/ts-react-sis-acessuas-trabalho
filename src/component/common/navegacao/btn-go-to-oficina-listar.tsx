import { Link } from "react-router-dom"

type BtnGoToOficinaListarParams = { grupoId?: number }
export default function BtnGoToOficinaListar({ grupoId }: Readonly<BtnGoToOficinaListarParams>) {
    if (grupoId) {
        return <Link to={`/oficina/listar/${grupoId}`}>Oficinas</Link>
    }
}