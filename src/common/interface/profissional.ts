export type ProfissionalResponseVinculo = 'medio' | 'superior' | 'coordenador'

export type ProfissionalResponseFromacao = 'medio' | 'superior' | 'mestre' | 'doutorado';

export interface ProfissionalResponse{
    id: number;
    nome: string;
    formacao: ProfissionalResponseFromacao;
    vinculo?: ProfissionalResponseVinculo;
}