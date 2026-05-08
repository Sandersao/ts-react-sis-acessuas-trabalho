import { useEffect, useMemo, useState } from "react";
import { makeEnderecoService } from "@src/feature/endereco/service/endereco.service";
import { Cache } from "@src/shared/util/cache";
import type { Estado } from "@src/feature/endereco/dto/endereco-listar.dto";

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
