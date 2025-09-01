
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Activity } from '../../types';
import { ActivityStatus } from '../../types';
import { fetchPendingActivities, updateActivityStatus } from '../../services/mockApiService';
import { Spinner } from '../../components/common/Spinner';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

const FacultyQueuePage: React.FC = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      fetchPendingActivities(user.dept)
        .then(data => {
          setActivities(data);
          setLoading(false);
        })
        .catch(console.error);
    }
  }, [user]);
  
  const handleUpdate = async (id: number, status: ActivityStatus) => {
    setUpdatingId(id);
    // In a real app, you'd show a modal for rejection comments.
    const comment = status === ActivityStatus.REJECTED ? prompt("Please provide a reason for rejection:") : undefined;
    if (status === ActivityStatus.REJECTED && !comment) {
        setUpdatingId(null);
        return; // Don't reject without a comment
    }
    
    await updateActivityStatus(id, status, comment || undefined);
    setActivities(activities.filter(a => a.id !== id));
    setUpdatingId(null);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Verification Queue</h1>
      {loading ? (
        <Spinner />
      ) : activities.length > 0 ? (
        <div className="space-y-4">
          {activities.map(activity => (
            <Card key={activity.id}>
              <div className="flex flex-col md:flex-row justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary">{activity.title}</h3>
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="font-semibold">Student:</span> {activity.studentName} | <span className="font-semibold">Type:</span> {activity.type}
                  </p>
                  <p className="text-neutral mt-2">{activity.description}</p>
                  <a href={activity.evidenceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent font-semibold hover:underline mt-2 inline-block">
                    View Evidence
                  </a>
                </div>
                <div className="flex items-center space-x-2 mt-4 md:mt-0 flex-shrink-0">
                  <Button variant="secondary" onClick={() => handleUpdate(activity.id, ActivityStatus.VERIFIED)} isLoading={updatingId === activity.id}>
                    Verify
                  </Button>
                  <Button variant="accent" className="bg-red-600 hover:bg-red-700" onClick={() => handleUpdate(activity.id, ActivityStatus.REJECTED)} isLoading={updatingId === activity.id}>
                    Reject
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
            <p className="text-center text-gray-500">The verification queue is empty. Well done!</p>
        </Card>
      )}
    </div>
  );
};

export default FacultyQueuePage;
