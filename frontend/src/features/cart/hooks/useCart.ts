import { useAppDispatch, useAppSelector } from '../../../app/hooks';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const { items, totalItems, totalPrice } = useAppSelector((state) => ({
    items: [],
    totalItems: 0,
    totalPrice: 0,
  } as any));

  return { items, totalItems, totalPrice };
};
