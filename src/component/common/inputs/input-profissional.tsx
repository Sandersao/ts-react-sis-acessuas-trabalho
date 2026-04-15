import { profissionalListMock } from "../../../volatile/mock/profissionais";
import type { ProfissionalResponseFromacao } from "../../../common/interface/profissional";
import type { FormEvent } from "react";

type ProfissionalProps = {
  value?: string;
  onChange?: (id: number) => void;
  label?: string;
  formacaoList?: ProfissionalResponseFromacao[];
  disabledIdList?: (number | undefined)[];
  onInput?: (e: FormEvent<HTMLSelectElement>) => void;
};

export default function InputProfissional({
  onChange,
  label,
  formacaoList,
  disabledIdList,
}: Readonly<ProfissionalProps>) {
  formacaoList ??= ["doutorado", "mestre", "superior", "medio"];
  onChange ??= () => {};
  label ??= "Profissional";
  return (
    <label>
      <span>{label}: </span>
      <select onChange={(e) => onChange(Number.parseInt(e.target.value))}>
        <option value="" key="default">
          Selecione...
        </option>
        {profissionalListMock
          .filter((p) => !disabledIdList?.includes(p.id))
          .filter((p) => formacaoList.includes(p.formacao))
          .map((profissional) => (
            <option key={profissional.id} value={profissional.id}>
              {profissional.nome} - {profissional.formacao}
            </option>
          ))}
      </select>
    </label>
  );
}
