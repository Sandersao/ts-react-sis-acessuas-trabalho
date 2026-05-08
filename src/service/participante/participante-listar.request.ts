import { PaginacaoRequest } from "@src/service/commun/paginacao.request";

export class ParticipanteListarRequest extends PaginacaoRequest{
    grupoId?: string;
    nome?: string;
    cpf?: string;
    pisNis?: string;
}