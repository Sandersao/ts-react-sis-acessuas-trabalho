import type { CSSProperties } from "react";

export const limitarTexto = (chars: number = 3): CSSProperties => {
  return {
    display: "inline-block",
    maxWidth: `${chars + 2}ch`,
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  };
};
