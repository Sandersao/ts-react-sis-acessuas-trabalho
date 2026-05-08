import { Text, type TextCustomEvent } from "@src/component/common/inputs/raw/text"

type InputCpfProps = {
    onChange?: (e: TextCustomEvent) => void,
    value?: string
}

export function InputCpf({onChange, value}: Readonly<InputCpfProps>){
    return <Text label="CPF" onChange={(e) => onChange?.(e)} value={value} />
}