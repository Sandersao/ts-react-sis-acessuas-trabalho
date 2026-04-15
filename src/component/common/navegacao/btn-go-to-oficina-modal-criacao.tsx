type BtnGoToOficinaModalCriacaoProps = {
    onClick?: () => void
}

export default function BtnGoToOficinaModalCriacao({onClick} : Readonly<BtnGoToOficinaModalCriacaoProps>) {
    return <button onClick={() => onClick?.()}>Adicionar</button>
}