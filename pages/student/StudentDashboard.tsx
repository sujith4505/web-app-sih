
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Activity } from '../../types';
import { fetchActivitiesByStudent } from '../../services/mockApiService';
import { Card } from '../../components/common/Card';
import { Spinner } from '../../components/common/Spinner';
import { StudentDashboardSummary } from '../../components/dashboard/StudentDashboardSummary';
import { ActivityStatus } from '../../types';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchActivitiesByStudent(user.id)
        .then(data => {
          setActivities(data);
          setLoading(false);
        })
        .catch(console.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (loading) {
    return <Spinner />;
  }
  
  const verifiedCount = activities.filter(a => a.status === ActivityStatus.VERIFIED).length;
  const pendingCount = activities.filter(a => a.status === ActivityStatus.PENDING).length;
  const rejectedCount = activities.filter(a => a.status === ActivityStatus.REJECTED).length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Welcome, {user?.name}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center bg-green-50 border-l-4 border-secondary">
          <h2 className="text-4xl font-bold text-secondary">{verifiedCount}</h2>
          <p className="text-lg font-medium text-gray-600">Verified</p>
        </Card>
        <Card className="text-center bg-yellow-50 border-l-4 border-accent">
          <h2 className="text-4xl font-bold text-accent">{pendingCount}</h2>
          <p className="text-lg font-medium text-gray-600">Pending</p>
        </Card>
        <Card className="text-center bg-red-50 border-l-4 border-red-500">
          <h2 className="text-4xl font-bold text-red-600">{rejectedCount}</h2>
          <p className="text-lg font-medium text-gray-600">Rejected</p>
        </Card>
      </div>

      <StudentDashboardSummary activities={activities} />

    </div>
  );
};

export default StudentDashboard;
