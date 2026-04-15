export interface ParticipanteResponse {
    id: number
    nome: string
    nascimentoData: Date
    cpf: string
    pisNis: string
}

export interface ParticipanteVinculoRequest {
    participanteId: number,
    grupoId: string
}

export interface ParticipanteVinculoResponse {
    participanteId: number,
    grupoId: string
}