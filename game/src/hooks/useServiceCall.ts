import { useCallback, useState } from "react";

interface UseServiceCallResult<Data, Args extends unknown[]> {
  error: Error | null;
  isLoading: boolean;
  hasError: boolean;
  call: (...args: Args) => Promise<Data>;
}

const toError = (error: unknown): Error => {
  if (error instanceof Error) return error;
  return new Error("Unexpected service error");
};

const useServiceCall = <Data, Args extends unknown[]>(
  serviceFn: (...args: Args) => Promise<Data>,
): UseServiceCallResult<Data, Args> => {
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const call = useCallback(
    async (...args: Args): Promise<Data> => {
      setIsLoading(true);
      setError(null);

      try {
        return await serviceFn(...args);
      } catch (err) {
        const parsedError = toError(err);
        setError(parsedError);
        throw parsedError;
      } finally {
        setIsLoading(false);
      }
    },
    [serviceFn],
  );

  return {
    error,
    isLoading,
    hasError: error !== null,
    call,
  };
};

export default useServiceCall;
