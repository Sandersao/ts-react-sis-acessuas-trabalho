import { profissionalListMock } from "@src/volatile/mock/profissionais";
import type {
  ProfissionalResponse,
  ProfissionalResponseFromacao,
} from "@src/common/interface/profissional";
import { useEffect, useState } from "react";
import { Select, type SelectCustomEvent } from "@src/shared/components/inputs/raw/select";
import type { UUID } from "@src/common/function/make-uuid";

type ProfissionalProps = {
  value?: UUID;
  label?: string;
  onChange?: (e: SelectCustomEvent<UUID>) => void;
  orgaoId?: string;
  formacaoList?: ProfissionalResponseFromacao[];
  removedIdList?: (UUID | undefined)[];
};

export default function InputProfissional({
  label,
  value,
  onChange,
  orgaoId,
  formacaoList = [],
  removedIdList = [],
}: Readonly<ProfissionalProps>) {
  const [optionList, setOptionList] = useState<ProfissionalResponse[]>([]);
  useEffect(() => {
    let profissionalList = profissionalListMock.filter(
      (o) => !removedIdList.includes(o.id)
    );
    if(orgaoId){
      profissionalList = profissionalList.filter((profissional) => {
        return profissional.vinculo?.orgaoId === Number.parseInt(orgaoId);
      });
    }
    if (formacaoList.length > 0) {
      profissionalList = profissionalList.filter((profissional) =>
        formacaoList.includes(profissional.formacao)
      );
    }
    setOptionList(profissionalList);
  }, [removedIdList, orgaoId]);

  return (
    <Select<UUID>
      label={label ?? "Profissional"}
      optionList={optionList.map((e) => ({
        key: e.id,
        value: e.nome,
      }))}
      value={value}
      disabled={optionList.length === 0}
      onChange={(e) => onChange?.(e)}
    />
  );
}
