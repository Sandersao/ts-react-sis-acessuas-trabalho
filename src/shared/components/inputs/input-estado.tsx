import { useEstadoList } from "@src/hooks/use-estado-list";
import { Select, type SelectCustomEvent } from "@src/shared/components/inputs/raw/select";

type EstadoProps = {
  onChange?: (e: SelectCustomEvent<number>) => void;
  value?: number;
};

export default function InputEstado({ value, onChange }: Readonly<EstadoProps>) {
  const { list: optionList } = useEstadoList();
  return (
      <Select
        label="Estado"
        optionList={optionList.map((e) => ({ key: e.ibge, value: e.nome }))}
        value={value}
        onChange={(e) => onChange?.(e)}
        disabled={optionList.length === 0}
      />
  );
}
