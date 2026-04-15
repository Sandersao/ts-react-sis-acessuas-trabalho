import { useState } from "react";
import type {
  GrupoCadastrarRequest,
  GrupoListarRequest,
} from "../../common/interface/grupo";
import InputCidade from "../common/inputs/input-cidade";
import InputEstado from "../common/inputs/input-estado";
import InputOrgao from "../common/inputs/input-orgao";
import InputProfissional from "../common/inputs/input-profissional";
import { InputVigencia } from "../common/inputs/input-vigencia";
import { InputNome } from "../common/inputs/input-nome";
import { InputTipoExecucao } from "../common/inputs/input-tipo-execucao";

interface CorpoTecnicoRequest {
  coordenadorId?: number;
  tecnicoSuperiorId?: number;
  tecnicoMedioId?: number;
}

type GrupoFormularioProps = {
  grupo?: GrupoCadastrarRequest;
  setGrupo: React.Dispatch<React.SetStateAction<GrupoCadastrarRequest>>;
};

export function GrupoFormulario({
  grupo,
  setGrupo,
}: Readonly<GrupoFormularioProps>) {
  const [crasFiltroRequest, setCrasFiltroRequest] =
    useState<GrupoListarRequest>({});
  const [corpoTecnicoRequest, setCorpoTecnicoRequest] =
    useState<CorpoTecnicoRequest>();
  return (
    <form action="">
      <InputVigencia
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            vigenciaId: (e.target as HTMLSelectElement).value,
          }));
        }}
      />
      <br />
      <InputNome
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: (e.target as HTMLSelectElement).value,
          }));
        }}
      />
      <br />
      <InputEstado
        onInput={(e) => {
          const estadoIbgeId = (e.target as HTMLSelectElement).value;
          setGrupo((g) => ({
            ...g,
            estado: estadoIbgeId,
          }));

          setCrasFiltroRequest((f) => ({
            ...f,
            estadoIdIbge: estadoIbgeId,
          }));
        }}
      />
      <br />
      <InputCidade
        onInput={(e) => {
          const cidadeIdIbge = (e.target as HTMLSelectElement).value;
          setGrupo((g) => ({
            ...g,
            nome: cidadeIdIbge,
          }));
          setCrasFiltroRequest((f) => ({
            ...f,
            cidadeIdIbge: cidadeIdIbge,
          }));
        }}
        estadoIbgeId={crasFiltroRequest.estadoIdIbge}
      />
      <br />
      <InputOrgao
        label="Cras"
        onInput={(e) => {
          const orgaoId = (e.target as HTMLSelectElement).value;
          setGrupo((g) => ({
            ...g,
            nome: orgaoId,
          }));
          setCrasFiltroRequest((f) => ({ ...f, orgaoId: orgaoId }));
        }}
        cidadeIbgeId={crasFiltroRequest.cidadeIdIbge}
      />
      <br />
      <InputProfissional
        label="Coordenador"
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: (e.target as HTMLSelectElement).value,
          }));
        }}
        value={grupo?.coordenadorId}
        disabledIdList={[
          corpoTecnicoRequest?.tecnicoMedioId,
          corpoTecnicoRequest?.tecnicoSuperiorId,
        ]}
        onChange={(id) => {
          setCorpoTecnicoRequest((r) => ({ ...r, coordenadorId: id }));
        }}
      />
      <br />
      <InputProfissional
        label="Técnico de Nível Superior"
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: (e.target as HTMLSelectElement).value,
          }));
        }}
        value={grupo?.tecnicoNivelSuperiorId}
        disabledIdList={[
          corpoTecnicoRequest?.tecnicoMedioId,
          corpoTecnicoRequest?.coordenadorId,
        ]}
        onChange={(id) => {
          setCorpoTecnicoRequest((r) => ({ ...r, tecnicoSuperiorId: id }));
        }}
      />
      <br />
      <InputProfissional
        label="Técnico de Nível Médio"
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: (e.target as HTMLSelectElement).value,
          }));
        }}
        value={grupo?.tecnicoNivelMedioId}
        disabledIdList={[
          corpoTecnicoRequest?.tecnicoSuperiorId,
          corpoTecnicoRequest?.coordenadorId,
        ]}
        onChange={(id) => {
          setCorpoTecnicoRequest((r) => ({ ...r, tecnicoMedioId: id }));
        }}
      />
      <br />
      <InputTipoExecucao
        onInput={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: (e.target as HTMLSelectElement).value,
          }));
        }}
        value={grupo?.modoExecucao}
      />
      <br />
      <InputOrgao
        label="Local da execução"
        onInput={(e) => {
          const orgaoId = (e.target as HTMLSelectElement).value;
          setGrupo((g) => ({
            ...g,
            nome: orgaoId,
          }));
          setCrasFiltroRequest({ ...crasFiltroRequest, orgaoId: orgaoId });
        }}
        cidadeIbgeId={crasFiltroRequest.cidadeIdIbge}
        disabled={grupo?.modoExecucao === "direta"}
        removidosIdList={[crasFiltroRequest?.orgaoId]}
        value={crasFiltroRequest?.orgaoId}
      />
    </form>
  );
}
