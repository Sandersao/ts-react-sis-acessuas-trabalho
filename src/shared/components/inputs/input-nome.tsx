import { Text, type TextCustomEvent } from "@src/shared/components/inputs/raw/text";

type InputNomeProps = {
    onChange?: (e: TextCustomEvent) => void,
    value?: string
}

export function InputNome({onChange, value}: Readonly<InputNomeProps>){
    return <Text label="Nome" value={value} onChange={(e) => {
        onChange?.(e)
    }} />;
}