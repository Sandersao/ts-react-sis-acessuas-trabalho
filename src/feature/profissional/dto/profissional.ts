import type { UUID } from "@src/shared/type/uuid";

export type ProfissionalResponseVinculoTipo = 'medio' | 'superior' | 'coordenador'
type ProfissionalResponseVinculo = {
    profissionalId: UUID,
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