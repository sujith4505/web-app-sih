
import React, { useState, useEffect } from 'react';
import { getAdminAnalytics } from '../../services/mockApiService';
import { Spinner } from '../../components/common/Spinner';
import { AdminAnalyticsChart } from '../../components/dashboard/AdminAnalyticsChart';
import { Button } from '../../components/common/Button';

interface AnalyticsData {
  activitiesByType: { name: string; value: number }[];
  verifiedVsPending: { name: string; value: number; fill: string }[];
}

const AdminDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminAnalytics()
      .then(data => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold text-primary">Admin Analytics</h1>
        <div className="flex space-x-2">
            <Button variant="primary">Export NAAC Data (CSV)</Button>
            <Button variant="secondary">Export NIRF Data (CSV)</Button>
        </div>
      </div>
      
      {loading || !analytics ? (
        <Spinner />
      ) : (
        <AdminAnalyticsChart 
            activitiesByType={analytics.activitiesByType} 
            verifiedVsPending={analytics.verifiedVsPending} 
        />
      )}
    </div>
  );
};

export default AdminDashboard;
