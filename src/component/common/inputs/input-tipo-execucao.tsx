import type { GrupoModoExecucaoTipo } from "../../../common/interface/grupo-modo-execucao";
import { Select, type SelectCustomEvent } from "./raw/select";

type InputTipoExecucaoProps = {
  value?: GrupoModoExecucaoTipo;
  onChange?: (e: SelectCustomEvent<GrupoModoExecucaoTipo>) => void;
};

export function InputTipoExecucao({
  onChange,
  value,
}: Readonly<InputTipoExecucaoProps>) {
  return (
    <Select<GrupoModoExecucaoTipo>
      label={"Tipo de execução"}
      optionList={[
        { key: "direta", value: "Direta" },
        { key: "indireta", value: "Indireta" },
      ]}
      value={value}
      onChange={(e) => onChange?.(e)}
      withoutEmptyOption={true}
    />
  );
}
