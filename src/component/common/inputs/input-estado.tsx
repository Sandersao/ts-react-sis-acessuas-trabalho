import type { FormEvent } from "react";
import { useEstadoList } from "../../../hooks/use-estado-list";

type EstadoProps = {
  onInput?: (e: FormEvent<HTMLSelectElement>) => void;
  value?: string;
  onChange?: (estadoIbge: number) => void;
};

export default function InputEstado({
  value,
  onInput,
}: Readonly<EstadoProps>) {
  const { list: optionList } = useEstadoList();
  return (
    <label>
      <span>Estado: </span>
      <select
        onInput={(e) => onInput?.(e)}
        defaultValue={value}
      >
        <option value="" key="default">
          Selecione...
        </option>
        {optionList.map((estado) => (
          <option key={estado.ibge} value={estado.ibge}>
            {estado.nome}
          </option>
        ))}
      </select>
    </label>
  );
}
