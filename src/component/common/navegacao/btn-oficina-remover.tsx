import type { Dispatch, SetStateAction } from "react";
import type { OficinaResponse } from "../../../common/interface/oficina";

type BtnOficinaRemoverProps = {
  setOficinaList: Dispatch<SetStateAction<OficinaResponse[]>>;
  oficina: OficinaResponse;
};

export default function BtnOficinaRemover({
  setOficinaList,
  oficina,
}: Readonly<BtnOficinaRemoverProps>) {
  return (
    <button
      onClick={() =>
        setOficinaList((oficinaList) =>
          oficinaList.filter((o) => o.id !== oficina.id)
        )
      }
    >
      Remover
    </button>
  );
}
