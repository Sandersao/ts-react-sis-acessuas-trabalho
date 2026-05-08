import type { UUID } from "@src/shared/type/uuid"

// export interface VigenciaResponse {
//     id: UUID,
//     nome: string,
//     inicio: Date,
//     fim: Date
// }

// export interface TecnicoResponse {
//     id: UUID
//     nome: string
//     escolaridade: 'médio' | 'superior'
// }

export interface GrupoResponse {
    id: UUID
    nome: string
    vigenciaId: UUID
    estagioId: number
    coordenadorId: UUID
    tecnicoNivelSuperiorId: UUID
    tecnicoNivelMedioId: UUID
    crasId: UUID
    orgaoExeucaoId?: UUID
    registroInsercao: Date
    registroInsercaoResponsavelId: UUID
    registroUltimaAtualizacao?: Date
    registroUltimaAtualizacaoResponsavelId?: UUID
}

export interface GrupoListarRequest {
    estadoIdIbge?: number,
    cidadeIdIbge?: number,
    orgaoId?: UUID
    estagioId?: UUID
}