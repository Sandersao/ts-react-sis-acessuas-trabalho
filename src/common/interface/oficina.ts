import type { UUID } from "../function/makeUuid";

export interface OficinaResponse {
  id: string;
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
  id?: string;
  nome?: string;
  realizacaoData?: Date;
  cargaHoraria?: number;
  argumentoList: string[] = [];
  constructor(
    grupoId?: string,
    id?: string,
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
