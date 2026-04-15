import type { FormEvent } from "react"

type InputPisNisProps = {
    onInput?: (e: FormEvent<HTMLInputElement>) => void,
    value?: string
}

export function InputPisNis({onInput, value}: Readonly<InputPisNisProps>){
    return <label>
        <span>PIS/NIS: </span>
        <input type="text" name="pisNis" onInput={(e) => onInput?.(e)} value={value}/>
      </label>
}