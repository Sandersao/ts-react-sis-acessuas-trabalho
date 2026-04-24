import { useEffect, useState } from "react";
import { orgaoListMock } from "../../../volatile/mock/orgao";
import type { OrgaoResponse } from "../../../common/interface/orgao";
import { Select, type SelectCustomEvent } from "./raw/select";
import type { UUID } from "../../../common/function/makeUuid";
import type { GrupoCadastrarRequest } from "../../../common/interface/grupo";

type InputOrgaoParams = {
  label?: string;
  value?: UUID;
  removidosIdList?: (string | undefined)[];
  disabled?: boolean;
  onChange?: (e: SelectCustomEvent<UUID>) => void;
  grupo: GrupoCadastrarRequest;
};

export default function InputOrgao({
  label,
  value,
  removidosIdList,
  disabled,
  onChange,
  grupo,
}: Readonly<InputOrgaoParams>) {
  const [optionList, setOptionList] = useState<OrgaoResponse[]>([]);
  useEffect(() => {
    setOptionList(
      orgaoListMock
        .filter((o) =>
          removidosIdList === undefined
            ? true
            : !removidosIdList?.includes(o.id)
        )
        .filter((o) => o.cidadeIbge === grupo.cidadeIbge)
    );
  }, [grupo.cidadeIbge, grupo.estadoIbge, grupo.modoExecucao, grupo.cras, grupo.orgaoExeucao]);
  return (
    <Select<UUID>
      label={optionList.length === 0 ? "Selecione a cidade" : label ?? "Orgão"}
      optionList={optionList.map((e) => ({ key: e.id, value: e.nome }))}
      value={value}
      disabled={optionList.length === 0 || disabled}
      onChange={(e) => onChange?.(e)}
    />
  );
}
