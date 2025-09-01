
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Activity } from '../../types';
import { fetchActivitiesByStudent } from '../../services/mockApiService';
import { Spinner } from '../../components/common/Spinner';
import { ActivityCard } from '../../components/ActivityCard';

const MyActivitiesPage: React.FC = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
      fetchActivitiesByStudent(user.id)
        .then(data => {
          setActivities(data.sort((a,b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()));
          setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">My Activities</h1>
      {loading ? (
        <Spinner />
      ) : activities.length > 0 ? (
        <div className="space-y-4">
          {activities.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <p>You haven't added any activities yet.</p>
      )}
    </div>
  );
};

export default MyActivitiesPage;
