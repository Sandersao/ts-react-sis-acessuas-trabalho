import { useEffect, useState, type FormEvent } from "react";
import { orgaoListMock } from "../../../volatile/mock/orgao";
import type { OrgaoResponse } from "../../../common/interface/orgao";

type InputOrgaoParams = {
  cidadeIbgeId?: string;
  onChange?: (cidadeIbge: number) => void;
  label?: string;
  default?: number;
  disabled?: boolean;
  removidosIdList?: (string | undefined)[];
  onInput?: (e: FormEvent<HTMLSelectElement>) => void;
  value?: string;
};

export default function InputOrgao({
  cidadeIbgeId,
  onChange,
  label,
  disabled,
  removidosIdList,
  value,
}: Readonly<InputOrgaoParams>) {
  const [orgaoOptionList, setOrgaoOptionList] = useState<OrgaoResponse[]>([]);
  useEffect(
    () =>
      setOrgaoOptionList(
        orgaoListMock
          .filter((o) => !(removidosIdList ?? []).includes(o.id))
          .filter((orgao) => orgao.cidadeIbge === cidadeIbgeId)
      ),
    [cidadeIbgeId]
  );
  return (
    <label>
      <span>{label ?? "Orgão"}: </span>
      <select
        onChange={(e) => onChange?.(Number.parseInt(e.target.value))}
        disabled={disabled ?? false}
        defaultValue={value}
      >
        {orgaoOptionList.length === 0 && (
          <option value="" key="default">
            Selecione a cidade
          </option>
        )}

        {orgaoOptionList.length > 0 && (
          <option value="" key="defalt">
            Selecione
          </option>
        )}

        {orgaoOptionList.map((orgao) => (
          <option key={orgao.id} value={orgao.id}>
            {orgao.nome}
          </option>
        ))}
      </select>
    </label>
  );
}
