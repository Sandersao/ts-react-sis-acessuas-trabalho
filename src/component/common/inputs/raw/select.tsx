import { useEffect, useState } from "react";

export interface SelectCustomEvent<T = string> {
  target: {
    value: T;
  };
}

export type SelectKeyValue<T> = { key: T; value: string };

type SelectProps<T> = {
  label: string;
  onChange?: (e: SelectCustomEvent<T>) => void;
  value?: T;
  disabled?: boolean;
  optionList: SelectKeyValue<T>[];
  withoutEmptyOption?: boolean;
};

export function Select<T = string>({
  label,
  optionList,
  onChange,
  value,
  disabled,
  withoutEmptyOption = false,
}: Readonly<SelectProps<T>>) {
  const [hasValue, setHasValue] = useState(!!value);
  useEffect(() => {
    if (optionList.length === 0) {
      setHasValue(false);
    }
  }, [optionList]);
  useEffect(() => {
    if (value && value !== "") {
      setHasValue(true);
      return;
    }
    setHasValue(false);
  }, [value]);
  return (
    <label className={`field floating ${hasValue ? "has-value" : ""}`}>
      <select
        disabled={disabled}
        className="input"
        value={value as string | number | readonly string[] | undefined}
        onChange={(e) => {
          setHasValue(!!e.target.value);
          onChange?.({
            target: { value: e.target.value as T },
          } as SelectCustomEvent<T>);
        }}
      >
        {!withoutEmptyOption && <option value="" key="default"></option>}
        {optionList.map((option) => (
          <option key={option.key?.toString()} value={option.key?.toString()}>
            {option.value}
          </option>
        ))}
      </select>
      <span className="label">{label}</span>
    </label>
  );
}
