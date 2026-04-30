import React from 'react';

interface ErrorProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorProps> = ({ message }) => {
  return <div className="text-red-600 p-4">{message}</div>;
};
