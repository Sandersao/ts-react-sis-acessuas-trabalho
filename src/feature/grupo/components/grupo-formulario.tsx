import type { GrupoCadastrarRequest } from "@src/common/interface/grupo";
import InputCidade from "@src/shared/components/inputs/input-cidade";
import InputEstado from "@src/shared/components/inputs/input-estado";
import InputOrgao from "@src/shared/components/inputs/input-orgao";
import InputProfissional from "@src/shared/components/inputs/input-profissional";
import { InputVigencia } from "@src/shared/components/inputs/input-vigencia";
import { InputNome } from "@src/shared/components/inputs/input-nome";
import { InputTipoExecucao } from "@src/shared/components/inputs/input-tipo-execucao";

type GrupoFormularioProps = {
  grupo: GrupoCadastrarRequest;
  setGrupo: React.Dispatch<React.SetStateAction<GrupoCadastrarRequest>>;
};

export function GrupoFormulario({
  grupo,
  setGrupo,
}: Readonly<GrupoFormularioProps>) {
  return (
    <form className="grid-4">
      <InputVigencia
        value={grupo.vigenciaId}
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            vigenciaId: e.target.value,
          }));
        }}
      />
      <InputNome
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            nome: e.target.value,
          }));
        }}
      />
      <InputEstado
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            estadoIbge: e.target.value,
            cidadeIbge: undefined,
          }));
        }}
      />
      <InputCidade
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            cidadeIbge: e.target.value,
          }));
        }}
        estadoIbgeId={grupo?.estadoIbge}
      />
      <InputOrgao
        label="Cras"
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            cras: { id: e.target.value },
          }));
        }}
        removidosIdList={
          grupo.modoExecucao.tipo === "indireta" ? [grupo.orgaoExeucao?.id] : []
        }
        grupo={grupo}
      />
      <InputProfissional
        label="Coordenador"
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            coordenadorId: e.target.value,
          }));
        }}
        value={grupo.coordenadorId}
        removedIdList={[
          grupo.tecnicoNivelMedioId,
          grupo.tecnicoNivelSuperiorId,
        ]}
        orgaoId={grupo.cras?.id}
      />
      <InputProfissional
        label="Técnico de Nível Superior"
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            tecnicoNivelSuperiorId: e.target.value,
          }));
        }}
        value={grupo.tecnicoNivelSuperiorId}
        removedIdList={[grupo.tecnicoNivelMedioId, grupo.coordenadorId]}
        orgaoId={grupo.cras?.id}
      />
      <InputProfissional
        label="Técnico de Nível Médio"
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            tecnicoNivelMedioId: e.target.value,
          }));
        }}
        value={grupo.tecnicoNivelMedioId}
        removedIdList={[grupo.tecnicoNivelSuperiorId, grupo.coordenadorId]}
        orgaoId={grupo.cras?.id}
      />
      <InputTipoExecucao
        onChange={(e) => {
          setGrupo((g) => ({
            ...g,
            modoExecucao: {
              tipo: e.target.value,
            },
            orgaoExeucao: {
              id: e.target.value === "direta" ? grupo.cras?.id : undefined,
            },
          }));
        }}
        value={grupo.modoExecucao.tipo}
      />
      <InputOrgao
        label="Local da execução"
        disabled={grupo.modoExecucao.tipo === "direta"}
        onChange={(e) => {
          if (grupo.modoExecucao.tipo === "direta") {
            setGrupo((g) => ({
              ...g,
              orgaoExeucao: { id: undefined },
            }));
            return;
          }
          setGrupo((g) => ({
            ...g,
            orgaoExeucao: { id: e.target.value },
          }));
        }}
        grupo={grupo}
        removidosIdList={
          grupo.modoExecucao.tipo === "indireta" ? [grupo.cras?.id] : []
        }
        value={
          grupo.modoExecucao.tipo === "direta" ? grupo.cras?.id : undefined
        }
      />
    </form>
  );
}
