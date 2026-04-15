import { useState } from "react";
import type {
  OficinaFormRequest,
  OficinaResponse,
} from "../../../common/interface/oficina";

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
      <label>
        <span>Outros argumentos: </span>
        <input
          type="text"
          onInput={(e) =>
            setArgumentoOutroValue((e.target as HTMLInputElement).value)
          }
          value={argumentoOutroValue}
        />
        <button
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
      </label>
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
                <button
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
                  -
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
