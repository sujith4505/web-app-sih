
import React from 'react';
import type { Activity } from '../types';
import { StatusBadge } from './common/StatusBadge';
import { Card } from './common/Card';

interface ActivityCardProps {
  activity: Activity;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
  return (
    <Card className="flex flex-col md:flex-row justify-between items-start gap-4">
      <div className="flex-grow">
        <div className="flex items-center gap-4 mb-2">
          <h3 className="text-lg font-bold text-primary">{activity.title}</h3>
          <StatusBadge status={activity.status} />
        </div>
        <p className="text-sm text-gray-600 mb-1">
          <span className="font-semibold">Type:</span> {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} | <span className="font-semibold">Issuer:</span> {activity.issuer}
        </p>
        <p className="text-sm text-gray-500 mb-3">
          {new Date(activity.startDate).toLocaleDateString()} - {new Date(activity.endDate).toLocaleDateString()}
        </p>
        <p className="text-neutral">{activity.description}</p>
        {activity.status === 'rejected' && activity.rejectionComment && (
            <div className="mt-3 p-3 bg-red-50 border-l-4 border-red-400 text-red-700">
                <p className="font-bold">Rejection Reason:</p>
                <p>{activity.rejectionComment}</p>
            </div>
        )}
      </div>
      {activity.evidenceUrl && (
        <a href={activity.evidenceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent font-semibold hover:underline mt-2 md:mt-0">
          View Evidence
        </a>
      )}
    </Card>
  );
};
