import type { Tipificacao } from "../../common/interface/commum"
import type { GrupoResponse } from "../../common/interface/grupo"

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
        id: '1',
        vigenciaId: 1,
        nome: "Grupo de testes 1",
        estagioId: 1,
        crasId: 1,
        orgaoExeucaoId: 2,
        coordenadorId: 4,
        tecnicoNivelMedioId: 1,
        tecnicoNivelSuperiorId: 7,
        registroInsercao: new Date('2025-02-15'),
        registroInsercaoResponsavelId: 4,
    },
    {
        id: '2',
        vigenciaId: 1,
        nome: "Grupo de testes 2",
        estagioId: 1,
        crasId: 1,
        coordenadorId: 10,
        tecnicoNivelMedioId: 2,
        tecnicoNivelSuperiorId: 9,
        registroInsercao: new Date('2025-02-20'),
        registroInsercaoResponsavelId: 10,
    },
    {
        id: '3',
        vigenciaId: 1,
        nome: "Grupo de testes 3",
        estagioId: 1,
        crasId: 2,
        orgaoExeucaoId: 3,
        coordenadorId: 13,
        tecnicoNivelMedioId: 11,
        tecnicoNivelSuperiorId: 16,
        registroInsercao: new Date('2025-03-15'),
        registroInsercaoResponsavelId: 13,
    },
    {
        id: '4',
        vigenciaId: 1,
        nome: "Grupo de testes 3",
        estagioId: 3,
        crasId: 3,
        coordenadorId: 21,
        tecnicoNivelMedioId: 12,
        tecnicoNivelSuperiorId: 22,
        registroInsercao: new Date('2025-01-25'),
        registroInsercaoResponsavelId: 21,
    }
]