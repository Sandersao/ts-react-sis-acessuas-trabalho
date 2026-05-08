import { Text, type TextCustomEvent } from "@src/shared/components/inputs/raw/text"

type InputPisNisProps = {
    onChange?: (e: TextCustomEvent) => void,
    value?: string
}

export function InputPisNis({onChange, value}: Readonly<InputPisNisProps>){
    return <Text label="PIS/NIS" onChange={e => onChange?.(e)} value={value}/>
}