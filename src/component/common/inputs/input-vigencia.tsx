import type { UUID } from "../../../common/function/makeUuid";
import { Select, type SelectCustomEvent } from "./raw/select";

type InputVigenciaPros = {
  value?: UUID
  onChange?: (e: SelectCustomEvent<UUID>) => void
}

export function InputVigencia({onChange, value}: Readonly<InputVigenciaPros>) {
  const optionList = [{key: '1' as UUID, value: 'Vigência X'}]
  return <Select<UUID>
        label={"Vigência"}
        optionList={optionList}
        value={value}
        onChange={(e) => {
          onChange?.(e)
        }}
      />
}
