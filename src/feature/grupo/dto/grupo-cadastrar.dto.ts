import type { UUID } from "@src/shared/type/uuid";
import type { GrupoModoExecucaoTipo } from "@src/feature/grupo/types/grupo-execucao-tipo";
import type { OrgaoGrupoCadastrarRequest } from "@src/feature/orgao";

export interface GrupoModoExecucao{
    tipo: GrupoModoExecucaoTipo;
}

export interface GrupoCadastrarRequest {
    id: UUID
    nome: string
    vigenciaId?: UUID
    coordenadorId?: UUID
    tecnicoNivelSuperiorId?: UUID
    tecnicoNivelMedioId?: UUID
    modoExecucao: GrupoModoExecucao
    estadoIbge?: number
    cidadeIbge?: number
    cras?: OrgaoGrupoCadastrarRequest
    orgaoExeucao?: OrgaoGrupoCadastrarRequest
}