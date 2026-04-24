import { profissionalListMock } from "../../../volatile/mock/profissionais";
import type {
  ProfissionalResponse,
  ProfissionalResponseFromacao,
} from "../../../common/interface/profissional";
import { useEffect, useState } from "react";
import { Select, type SelectCustomEvent } from "./raw/select";

type ProfissionalProps = {
  value?: number;
  label?: string;
  onChange?: (e: SelectCustomEvent<number>) => void;
  orgaoId?: string;
  formacaoList?: ProfissionalResponseFromacao[];
  removedIdList?: (number | undefined)[];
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
    profissionalList = profissionalList.filter((profissional) => {
      return profissional.vinculo?.orgaoId === Number.parseInt(orgaoId!);
    });
    if (formacaoList.length > 0) {
      profissionalList = profissionalList.filter((profissional) =>
        formacaoList.includes(profissional.formacao)
      );
    }
    setOptionList(profissionalList);
  }, [removedIdList, orgaoId]);

  return (
    <Select<number>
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
