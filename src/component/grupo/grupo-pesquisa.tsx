import type {
  GrupoCadastrarRequest,
  GrupoListarRequest,
} from "../../common/interface/grupo";
import InputEstado from "../common/inputs/input-estado";
import InputCidade from "../common/inputs/input-cidade";
import InputOrgao from "../common/inputs/input-orgao";
import InputEstagio from "../common/inputs/input-estagio";
import type { UUID } from "../../common/function/makeUuid";

type GrupoPesquisaParams = {
  request: GrupoListarRequest;
  setRequest: (request: GrupoListarRequest) => void;
  onSubmit?: () => void;
};
function GrupoPesquisa({
  request,
  setRequest,
  onSubmit,
}: Readonly<GrupoPesquisaParams>) {
  return (
    <>
      <h1 className="titulo">Filtrar grupos</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.();
        }}
      >
        <div className="grid-2">
          <InputEstado
            onChange={(e) => {
              setRequest({ ...request, estadoIdIbge: e.target.value });
            }}
          />
          <InputCidade
            onChange={(e) => {
              setRequest({ ...request, cidadeIdIbge: e.target.value });
            }}
            estadoIbgeId={request.estadoIdIbge}
          />
          <InputOrgao
            onChange={(e) => {
              const orgaoId: UUID = (e.target as HTMLSelectElement)
                .value as UUID;
              setRequest({ ...request, orgaoId: orgaoId });
            }}
            label="CRAS"
            grupo={
              { cidadeIbge: request.cidadeIdIbge } as GrupoCadastrarRequest
            }
          />
          <InputEstagio
            onChange={(e) => {
              const estagioId: UUID = (e.target as HTMLSelectElement)
                .value as UUID;
              setRequest({ ...request, estagioId: estagioId });
            }}
          />
        </div>
        <button type="submit" className="button-primary">
          {" "}
          Pequisar
        </button>
      </form>
    </>
  );
}

export default GrupoPesquisa;
