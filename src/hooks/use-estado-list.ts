import { useEffect, useMemo, useState } from "react";
import type { Estado } from "@src/common/interface/grupo";
import { makeEnderecoService } from "@src/service/endereco.service";
import { Cache } from "@src/common/util/cache";

const cache = new Cache<Estado[]>();

export function useEstadoList() {
  const service = useMemo(() => makeEnderecoService(), []);

  const [list, setList] = useState<Estado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>();

  useEffect(() => {
    if (cache.isValid()) {
      setLoading(false);
      return;
    }

    service
      .listarEstado()
      .then((response) => setList(response))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { list: list, loading: loading, error: error };
}
