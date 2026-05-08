import { useEffect, useState } from "react";

export interface TextCustomEvent<T = string> {
  target: {
    value: T;
  };
}

type TextProps<T> = {
  label: string;
  onChange?: (e: TextCustomEvent<T>) => void;
  value?: T;
  disabled?: boolean;
  className?: string;
};

export function Text<T = string>({
  label,
  onChange,
  value,
  disabled,
  className
}: Readonly<TextProps<T>>) {
  const [hasValue, setHasValue] = useState(!!value);
  useEffect(() => {
    if (value && value !== "") {
      setHasValue(true);
      return;
    }
    setHasValue(false);
  }, [value]);
  return (
    <label className={`field floating ${hasValue ? "has-value" : ""} ${className}`}>
      <input
        type="text"
        disabled={disabled}
        value={value as string | number | readonly string[] | undefined}
        className="input"
        onChange={(e) => {
          setHasValue(!!e.target.value);
          onChange?.({
            target: { value: e.target.value as T },
          } as TextCustomEvent<T>);
        }}
      />
      <span className="label">{label}</span>
    </label>
  );
}
