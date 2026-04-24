type BtnGoToOficinaModalCriacaoProps = {
    onClick?: () => void
}

export default function BtnGoToOficinaModalCriacao({onClick} : Readonly<BtnGoToOficinaModalCriacaoProps>) {
    return <button onClick={() => onClick?.()} className="button-secondary">Adicionar</button>
}