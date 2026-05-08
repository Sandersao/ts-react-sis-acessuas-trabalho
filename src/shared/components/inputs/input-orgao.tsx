import { useEffect, useState } from "react";
import { orgaoListMock } from "@src/volatile/mock/orgao";
import type { OrgaoResponse } from "@src/feature/orgao/dto/orgao";
import { Select, type SelectCustomEvent } from "@src/shared/components/inputs/raw/select";
import type { UUID } from "@src/shared/type/uuid";
import type { GrupoCadastrarRequest } from "@src/feature/grupo/dto/grupo-cadastrar.dto";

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
