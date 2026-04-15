import type { UUID } from "../function/makeUuid"

export interface VigenciaResponse {
    id: UUID,
    nome: string,
    inicio: Date,
    fim: Date
}

export interface TecnicoResponse {
    id: UUID
    nome: string
    escolaridade: 'médio' | 'superior'
}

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

export interface GrupoCadastrarRequest {
    id?: UUID
    nome?: string
    vigenciaId?: UUID
    coordenadorId?: UUID
    tecnicoNivelSuperiorId?: UUID
    tecnicoNivelMedioId?: UUID
    modoExecucaoId?: UUID
    crasId?: UUID
    orgaoExeucaoId?: UUID
}


export interface GrupoListarRequest {
    estadoIdIbge?: string,
    cidadeIdIbge?: string,
    orgaoId?: UUID
    estagioId?: UUID
}

export interface GrupoDetalharRequest {
    id: UUID
}

export interface Estado {
    ibge: string
    nome: string
}

export interface Cidade {
    ibge: string
    nome: string
    ufIbge?: string
}