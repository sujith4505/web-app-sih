
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../common/Card';

interface ChartData {
  name: string;
  value: number;
  fill?: string;
}

interface AdminAnalyticsChartProps {
  activitiesByType: ChartData[];
  verifiedVsPending: ChartData[];
}

export const AdminAnalyticsChart: React.FC<AdminAnalyticsChartProps> = ({ activitiesByType, verifiedVsPending }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="text-lg font-semibold text-primary mb-4">Activities by Type</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={activitiesByType} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#1E3A8A" name="Count" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold text-primary mb-4">Activity Status Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={verifiedVsPending}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                    {verifiedVsPending.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
