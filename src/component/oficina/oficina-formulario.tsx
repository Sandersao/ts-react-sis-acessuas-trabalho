import { useState } from "react";
import {
  OficinaFormRequest,
  type OficinaResponse,
} from "../../common/interface/oficina";
import { InputNome } from "../common/inputs/input-nome";
import { InputArgumento } from "../common/inputs/input-argumento";
import { mapperOficinaFormRequestToOficinaResponse } from "../../common/mapper/mapper.oficina-form-request-to-oficina-response";

type OficinaFormularioProps = {
  id?: string;
  grupoId?: string;
  setOficinaList: React.Dispatch<React.SetStateAction<OficinaResponse[]>>;
  endEvent?: () => void
};

/** @todo Avaliar a possibilidade de incubir o backend de fazer a criação dos dados de oficina */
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
        onInput={(e) =>
          setOficinaForm({
            ...oficinaForm,
            nome: (e.target as HTMLInputElement).value,
          })
        }
      />
      <br />
      <label>
        <span>Data</span>
        <input
          type="date"
          onInput={(e) =>
            setOficinaForm({
              ...oficinaForm,
              realizacaoData: new Date((e.target as HTMLDataElement).value),
            })
          }
        />
      </label>
      <br />
      <label>
        <span>Carga horária</span>
        <input
          type="number"
          onInput={(e) =>
            setOficinaForm({
              ...oficinaForm,
              cargaHoraria: Number.parseInt(
                (e.target as HTMLInputElement).value
              ),
            })
          }
        />
      </label>
      <br />
      <InputArgumento oficina={oficinaForm} setOficinaForm={setOficinaForm} />
      <button
        onClick={() => {
          if (!oficinaForm) {
            return;
          }

          setOficinaList((ol) => {
            return [
              ...ol,
              mapperOficinaFormRequestToOficinaResponse(
                oficinaForm
              ),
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
