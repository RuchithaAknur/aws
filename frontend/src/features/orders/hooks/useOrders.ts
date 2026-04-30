import { useAppDispatch, useAppSelector } from '../../../app/hooks';

export const useOrders = () => {
  const dispatch = useAppDispatch();
  const { items, isLoading, error } = useAppSelector((state) => ({
    items: [],
    isLoading: false,
    error: null,
  } as any));

  return { items, isLoading, error };
};
