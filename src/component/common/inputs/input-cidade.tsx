import type { FormEvent } from "react";
import { useCidadeList } from "../../../hooks/use-cidade-list";

type InputCidadeParams = {
  estadoIbgeId?: string;
  onInput?: (e: FormEvent<HTMLSelectElement>) => void;
  value?: string;
};

export default function InputCidade({
  estadoIbgeId,
  onInput,
  value,
}: Readonly<InputCidadeParams>) {
  const { list: optionList } = useCidadeList({ estadoIbgeId });
  return (
    <label>
      <span>Cidade: </span>
      <select
        onInput={(e) => onInput?.(e)}
        defaultValue={value}
      >
        {optionList.length === 0 && (
          <option key="default" value="">
            Selecione o estado
          </option>
        )}
        {optionList.length > 0 && (
          <option key="default" value="">
            Selecione
          </option>
        )}
        {optionList.map((cidade) => (
          <option key={cidade.ibge} value={cidade.ibge}>
            {cidade.nome}
          </option>
        ))}
      </select>
    </label>
  );
}
