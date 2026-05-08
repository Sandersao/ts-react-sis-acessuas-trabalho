import type { UUID } from "@src/common/function/make-uuid"


type OrgaoCategoria = 'cras' | 'ong'

export interface OrgaoResponse {
    id: UUID
    nome: string
    cidadeIbge: number
    categoria: OrgaoCategoria
}

export interface OrgaoGrupoCadastrarRequest {
    id?: UUID
}

export interface OrgaoCadastrarRequest {
    id: UUID
    nome?: string
    cidadeIbge?: string
    categoria?: OrgaoCategoria
}