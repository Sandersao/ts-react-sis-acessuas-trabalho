import type { UUID } from "@src/common/function/make-uuid"
import type { GrupoModoExecucao } from "@src/common/interface/grupo-modo-execucao"
import type { OrgaoGrupoCadastrarRequest } from "@src/common/interface/orgao"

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
    modoExecucao: GrupoModoExecucao
    estadoIbge?: number
    cidadeIbge?: number
    cras?: OrgaoGrupoCadastrarRequest
    orgaoExeucao?: OrgaoGrupoCadastrarRequest
}


export interface GrupoListarRequest {
    estadoIdIbge?: number,
    cidadeIdIbge?: number,
    orgaoId?: UUID
    estagioId?: UUID
}

export interface GrupoDetalharRequest {
    id: UUID
}

export interface Estado {
    ibge: number
    nome: string
}

export interface Cidade {
    ibge: number
    nome: string
    ufIbge?: number
}