import { useEffect, useState } from "react";

export interface IntegerCustomEvent {
  target: {
    value: number;
  };
}

type IntegerProps = {
  label: string;
  onChange?: (e: IntegerCustomEvent) => void;
  value?: number;
  disabled?: boolean;
  step?: number;
};

export function IntegerField({
  label,
  onChange,
  value,
  disabled,
  step = 1
}: Readonly<IntegerProps>) {
  const [hasValue, setHasValue] = useState(!!value);
  useEffect(() => {
    console.log(label, value);
    if (value !== null && value !== undefined) {
      setHasValue(true);
      return;
    }
    setHasValue(false);
  }, [value]);
  return (
    <label className={`field floating ${hasValue ? "has-value" : ""}`}>
      <input
        type="number"
        disabled={disabled}
        value={value as string | number | readonly string[] | undefined}
        className="input"
        step={step}
        onChange={(e) => {
          setHasValue(!!e.target.value);
          onChange?.({
            target: { value: Number.parseInt(e.target.value) },
          } as IntegerCustomEvent);
        }}
      />
      <span className="label">{label}</span>
    </label>
  );
}
