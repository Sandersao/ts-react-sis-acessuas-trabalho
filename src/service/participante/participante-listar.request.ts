import { PaginacaoRequest } from "../commun/paginacao.request";

export class ParticipanteListarRequest extends PaginacaoRequest{
    grupoId?: string;
    nome?: string;
    cpf?: string;
    pisNis?: string;
}