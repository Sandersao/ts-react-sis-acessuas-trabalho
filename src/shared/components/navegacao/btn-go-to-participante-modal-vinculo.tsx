type BtnGoToParticipanteModalVinculoProps = {
    onClick?: () => void
}

export default function BtnGoToParticipanteModalVinculo({onClick} : Readonly<BtnGoToParticipanteModalVinculoProps>) {
    return <button onClick={() => onClick?.()} className="button-secondary">Vincular</button>
}