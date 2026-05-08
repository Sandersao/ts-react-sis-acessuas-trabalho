import { useState } from "react";
import type {
  OficinaFormRequest,
  OficinaResponse,
} from "@src/feature/oficina/dto/oficina";
import { Text } from "@src/shared/components/inputs/raw/text";

type InputArgumentoProps = {
  setOficinaForm: React.Dispatch<React.SetStateAction<OficinaFormRequest>>;
  oficina: OficinaFormRequest;
};

export function InputArgumento({
  setOficinaForm,
  oficina,
}: Readonly<InputArgumentoProps>) {
  const [argumentoOutroValue, setArgumentoOutroValue] = useState<string>();
  return (
    <>
      <div className="grid no-wrap">
        <Text label="Outros argumentos" onChange={(e) =>
            setArgumentoOutroValue(e.target.value)
          }
          value={argumentoOutroValue} className="obj-9"/>
        <button className="button-secondary"
          onClick={() => {
            if (!argumentoOutroValue) {
              return;
            }
            setOficinaForm((o) => {
              const auxAgumentoOutros: string[] = o.argumentoList;
              if (!auxAgumentoOutros.includes(argumentoOutroValue)) {
                auxAgumentoOutros.push(argumentoOutroValue);
              }
              return {
                ...o,
                argumentoOutros: auxAgumentoOutros,
              } as OficinaResponse;
            });
            setArgumentoOutroValue("");
          }}
        >
          +
        </button>
      </div>
      <br />
      <table>
        <thead>
          <tr>
            <td>Argumentos:</td>
          </tr>
        </thead>
        <tbody>
          {(oficina?.argumentoList ?? []).map((ao) => (
            <tr key={ao}>
              <td>{ao}</td>
              <td>
                <button className="button-secondary"
                  onClick={() => {
                    let auxAgumentoOutros: string[] =
                      oficina.argumentoList.filter(
                        (argumento) => argumento !== ao
                      );
                    setOficinaForm({
                      ...oficina,
                      argumentoList: auxAgumentoOutros,
                    });
                  }}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
