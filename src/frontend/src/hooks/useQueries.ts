import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetScore() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['score'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getScore();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (height: number) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.saveScore(BigInt(Math.floor(height)));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['score'] });
    },
  });
}
