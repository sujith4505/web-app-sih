
import React from 'react';
import { ActivityStatus } from '../../types';

interface StatusBadgeProps {
  status: ActivityStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusStyles = {
    [ActivityStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    [ActivityStatus.VERIFIED]: 'bg-green-100 text-green-800',
    [ActivityStatus.REJECTED]: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};
