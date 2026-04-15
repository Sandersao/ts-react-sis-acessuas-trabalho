import type { FormEvent } from "react"

type InputCpfProps = {
    onInput?: (e: FormEvent<HTMLInputElement>) => void,
    value?: string
}

export function InputCpf({onInput, value}: Readonly<InputCpfProps>){
    return <label>
        <span>CPF: </span>
        <input type="text" name="cpf" onInput={(e) => onInput?.(e)} value={value}/>
      </label>
}