import type { FormEvent } from "react";

type InputVigenciaPros = {
  value?: string
  onInput?: (e: FormEvent<HTMLSelectElement>) => void
}

export function InputVigencia({onInput, value}: Readonly<InputVigenciaPros>) {
  return (
    <label>
      <span>Vigência: </span>
      <select onInput={(e) => onInput?.(e)} defaultValue={value}>
        <option value="">Selecione</option>
        <option value="1">Vigência X</option>
      </select>
    </label>
  );
}
