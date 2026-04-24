import { useEffect, useState } from "react";

export interface DateCustomEvent {
  target: {
    value: Date;
  };
}

type DateProps = {
  label: string;
  onChange?: (e: DateCustomEvent) => void;
  value?: Date;
  disabled?: boolean;
};

export function DateField({
  label,
  onChange,
  value,
  disabled,
}: Readonly<DateProps>) {
  const [hasValue, setHasValue] = useState(!!value);
  useEffect(() => {
    if (value) {
      setHasValue(true);
      return;
    }

    setHasValue(false);
  }, [value]);
  return (
    <label className={`field floating aways-on-top ${hasValue ? "has-value" : ""}`}>
      <input
        type="date"
        disabled={disabled}
        value={value as string | number | readonly string[] | undefined}
        className="input"
        onChange={(e) => {
          setHasValue(!!e.target.value);
          onChange?.({
            target: { value: new Date(e.target.value) },
          } as DateCustomEvent);
        }}
      />
      <span className="label">{label}</span>
    </label>
  );
}
