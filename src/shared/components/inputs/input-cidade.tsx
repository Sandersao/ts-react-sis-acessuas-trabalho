import { useCidadeList } from "@src/hooks/use-cidade-list";
import { Select, type SelectCustomEvent } from "@src/shared/components/inputs/raw/select";

type InputCidadeParams = {
  onChange?: (e: SelectCustomEvent<number>) => void;
  value?: number;
  estadoIbgeId?: number;
};

export default function InputCidade({
  onChange,
  value,
  estadoIbgeId,
}: Readonly<InputCidadeParams>) {
  const { list: optionList } = useCidadeList({ estadoIbgeId });
  return (
    <Select
      label={optionList.length === 0 ? "Selecione o estado" : "Cidade"}
      optionList={optionList.map((e) => ({ key: e.ibge, value: e.nome }))}
      value={value}
      onChange={(e) => onChange?.(e)}
      disabled={optionList.length === 0}
    />
  );
}
