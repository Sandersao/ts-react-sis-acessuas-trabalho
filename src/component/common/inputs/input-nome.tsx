import type { FormEvent } from "react"

type InputNomeProps = {
    onInput?: (e: FormEvent<HTMLInputElement>) => void,
    value?: string
}

export function InputNome({onInput, value}: Readonly<InputNomeProps>){
    return <label>
        <span>Nome: </span>
        <input type="text" name="nome" onInput={(e) => onInput?.(e)} value={value}/>
      </label>
}