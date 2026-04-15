import type { JSX } from "react"
import { grupoEstagioList } from "../../../volatile/mock/grupo"

function gerarOptionGrupoEstagio() {
    return [{ id: '', nome: 'Selecione' }, ...grupoEstagioList]
        .map((grupoEstagio, i) => <option key={i} value={grupoEstagio.id}>{grupoEstagio.nome}</option>)
}

type EstagioProps = { onChange?: (estadoIbge: number) => void }

export default function InputEstagio({ onChange }: EstagioProps) {
    const grupoEstagioOptionList: JSX.Element[] = gerarOptionGrupoEstagio()
    return (
        <label>
            Estagio da grupo:
            <select onChange={(e) => onChange ? onChange(parseInt(e.target.value)) : null}>
                {grupoEstagioOptionList}
            </select>
        </label>
    )
}