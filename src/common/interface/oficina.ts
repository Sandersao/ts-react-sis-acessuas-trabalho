import type { UUID } from "@src/common/function/make-uuid";

export interface OficinaResponse {
  id: UUID;
  grupoId: string;
  nome: string;
  argumentoList: string[];
  realizacaoData: Date;
  cargaHoraria: number;
  insercaoData?: Date;
  insercaoResponsavelId?: UUID;
  atualizacaoData?: Date;
  atualizacaoResponsavelId?: number;
}

export interface OficinaCadastroRequest {
  grupoId?: string;
  id?: string;
  nome?: string;
  realizacaoData?: Date;
  cargaHoraria?: number;
  argumentoList?: string[];
}

export class OficinaFormRequest {
  grupoId?: string;
  id?: UUID;
  nome?: string;
  realizacaoData?: Date;
  cargaHoraria?: number;
  argumentoList: string[] = [];
  constructor(
    grupoId?: string,
    id?: UUID,
    nome?: string,
    realizacaoData?: Date,
    cargaHoraria?: number,
    argumentoList: string[] = []
  ) {
    this.grupoId = grupoId;
    this.id = id;
    this.nome = nome;
    this.realizacaoData = realizacaoData;
    this.cargaHoraria = cargaHoraria;
    this.argumentoList = argumentoList;
  }
}
