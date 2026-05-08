import { makeUuid } from "@src/common/function/make-uuid"
import type { Tipificacao } from "@src/common/interface/commum"
import type { GrupoResponse } from "@src/common/interface/grupo"

export const grupoEstagioList: Tipificacao[] = [
    { id: 1, nome: 'Ativo' },
    { id: 2, nome: 'Inativo' },
    { id: 3, nome: 'Finalizado/Concluído' }
]

export const grupoExecucao: Tipificacao[] = [
    { id: 1, nome: 'Direta' },
    { id: 2, nome: 'Inderata' },
]

export const grupoEntidadeAtiva: Tipificacao[] = [
    { id: 1, nome: 'Já presentes no ACESSUAS' },
    { id: 2, nome: 'Ainda não presentes no ACESSUAS' },
]

export const grupoListMock: GrupoResponse[] = [
    {
        id: makeUuid(),
        vigenciaId: makeUuid(),
        nome: "Grupo de testes 1",
        estagioId: 1,
        crasId: makeUuid(),
        orgaoExeucaoId: makeUuid(),
        coordenadorId: makeUuid(),
        tecnicoNivelMedioId: makeUuid(),
        tecnicoNivelSuperiorId: makeUuid(),
        registroInsercao: new Date('2025-02-15'),
        registroInsercaoResponsavelId: makeUuid(),
    },
    {
        id: makeUuid(),
        vigenciaId: makeUuid(),
        nome: "Grupo de testes 2",
        estagioId: 1,
        crasId: makeUuid(),
        coordenadorId: makeUuid(),
        tecnicoNivelMedioId: makeUuid(),
        tecnicoNivelSuperiorId: makeUuid(),
        registroInsercao: new Date('2025-02-20'),
        registroInsercaoResponsavelId: makeUuid(),
    },
    {
        id: makeUuid(),
        vigenciaId: makeUuid(),
        nome: "Grupo de testes 3",
        estagioId: 1,
        crasId: makeUuid(),
        orgaoExeucaoId: makeUuid(),
        coordenadorId: makeUuid(),
        tecnicoNivelMedioId: makeUuid(),
        tecnicoNivelSuperiorId: makeUuid(),
        registroInsercao: new Date('2025-03-15'),
        registroInsercaoResponsavelId: makeUuid(),
    },
    {
        id: makeUuid(),
        vigenciaId: makeUuid(),
        nome: "Grupo de testes 3",
        estagioId: 3,
        crasId: makeUuid(),
        coordenadorId: makeUuid(),
        tecnicoNivelMedioId: makeUuid(),
        tecnicoNivelSuperiorId: makeUuid(),
        registroInsercao: new Date('2025-01-25'),
        registroInsercaoResponsavelId: makeUuid(),
    }
]