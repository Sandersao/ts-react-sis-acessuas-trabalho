import type { UUID } from "../function/makeUuid";

export type ProfissionalResponseVinculoTipo = 'medio' | 'superior' | 'coordenador'
type ProfissionalResponseVinculo = {
    profissionalId: number,
    orgaoId: number,
    vinculoTipo: ProfissionalResponseVinculoTipo
}

export type ProfissionalResponseFromacao = 'medio' | 'superior' | 'mestre' | 'doutorado';

export interface ProfissionalResponse{
    id: UUID;
    nome: string;
    formacao: ProfissionalResponseFromacao;
    vinculo?: ProfissionalResponseVinculo;
}