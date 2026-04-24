import { useState } from "react";
import {
  OficinaFormRequest,
  type OficinaResponse,
} from "../../common/interface/oficina";
import { InputNome } from "../common/inputs/input-nome";
import { InputArgumento } from "../common/inputs/input-argumento";
import { mapperOficinaFormRequestToOficinaResponse } from "../../common/mapper/mapper.oficina-form-request-to-oficina-response";
import { DateField } from "../common/inputs/raw/date";
import { IntegerField } from "../common/inputs/raw/integer";

type OficinaFormularioProps = {
  id?: string;
  grupoId?: string;
  setOficinaList: React.Dispatch<React.SetStateAction<OficinaResponse[]>>;
  endEvent?: () => void;
};

export function OficinaFormulario({
  grupoId,
  setOficinaList,
  endEvent,
}: Readonly<OficinaFormularioProps>) {
  const [oficinaForm, setOficinaForm] = useState<OficinaFormRequest>(
    new OficinaFormRequest(grupoId)
  );
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <InputNome
        onChange={(e) =>
          setOficinaForm({
            ...oficinaForm,
            nome: e.target.value,
          })
        }
      />
      <DateField
        label="Data"
        onChange={(e) => {
          setOficinaForm({
            ...oficinaForm,
            realizacaoData: e.target.value,
          });
        }}
      />
      <IntegerField label="Carga Horária"/>
      <InputArgumento oficina={oficinaForm} setOficinaForm={setOficinaForm} />
      <button className="button-primary"
        onClick={() => {
          if (!oficinaForm) {
            return;
          }

          setOficinaList((ol) => {
            return [
              ...ol,
              mapperOficinaFormRequestToOficinaResponse(oficinaForm),
            ];
          });
          endEvent?.();
        }}
      >
        Adicionar Oficina
      </button>
    </form>
  );
}
