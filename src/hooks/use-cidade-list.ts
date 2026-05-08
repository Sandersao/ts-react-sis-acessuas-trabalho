import { useEffect, useMemo, useState } from "react";
import { makeEnderecoService } from "@src/feature/endereco/service/endereco.service";
import { Cache } from "@src/shared/util/cache";
import type { Cidade } from "@src/feature/endereco/dto/endereco-listar.dto";

const cache = new Cache<Cidade[]>()

type useCidadeProps = { estadoIbgeId?: number };

export function useCidadeList({ estadoIbgeId }: useCidadeProps) {
  const service = useMemo(() => makeEnderecoService(), []);
  const [list, setList] = useState<Cidade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>();

  useEffect(() => {

    if (cache.isValid(estadoIbgeId)) {
      setList(cache.getData(estadoIbgeId));
      setLoading(false);
      return;
    }

    service
      .listarCidade({ estadoIbge: estadoIbgeId })
      .then((response) => {
        cache.setData(response, estadoIbgeId)
        setList(response)
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [estadoIbgeId]);

  return { list: list, loading: loading, error: error };
}
