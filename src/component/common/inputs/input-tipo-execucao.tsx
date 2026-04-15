import type { FormEvent } from "react";

export type GrupoModoExecucao = "direta" | "indireta";

type InputTipoExecucaoProps = {
  value?: GrupoModoExecucao;
  onInput?: (e: FormEvent<HTMLSelectElement>) => void;
};

export function InputTipoExecucao({
  onInput,
  value,
}: Readonly<InputTipoExecucaoProps>) {
  return (
    <label>
      <span>Tipo Execução: </span>
      <select onInput={(e) => onInput?.(e)} defaultValue={value}>
        <option value="direta">Direta</option>
        <option value="indireta">Indireta</option>
      </select>
    </label>
  );
}
