import { grupoEstagioList } from "@src/volatile/mock/grupo";
import { Select, type SelectCustomEvent } from "@src/shared/components/inputs/raw/select";

type EstagioProps = {
  label?: string;
  value?: string;
  onChange?: (e: SelectCustomEvent) => void;
};

export default function InputEstagio({ label, value, onChange }: Readonly<EstagioProps>) {
  const optionList = grupoEstagioList;
  return (
    <Select
      label={label ?? "Status do grupo"}
      optionList={optionList.map(o => ({key: o.id.toString(), value: o.nome}))}
      value={value}
      disabled={optionList.length === 0}
      onChange={(e) => onChange?.(e)}
    />
  );
}
