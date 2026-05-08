import { PaginacaoRequest } from "@src/shared/dto/paginacao.dto";

export class ParticipanteListarRequest extends PaginacaoRequest{
    grupoId?: string;
    nome?: string;
    cpf?: string;
    pisNis?: string;
}

export interface ParticipanteResponse {
    id: number
    nome: string
    nascimentoData: Date
    cpf: string
    pisNis: string
}