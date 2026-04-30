import { useAppDispatch, useAppSelector } from '../../../app/hooks';

export const useAuth = () => {
  const { user, isLoading, error, isAuthenticated } = useAppSelector((state) => ({
    user: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
  } as any));

  return { user, isLoading, error, isAuthenticated };
};
