
import React, { useState, useCallback } from 'react';
import type { Activity } from '../../types';
import { generatePortfolioSummary } from '../../services/geminiService';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

interface StudentDashboardSummaryProps {
  activities: Activity[];
}

export const StudentDashboardSummary: React.FC<StudentDashboardSummaryProps> = ({ activities }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateSummary = useCallback(async () => {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await generatePortfolioSummary(activities);
      setSummary(result);
    } catch (error) {
      setSummary('Failed to generate summary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [activities]);

  return (
    <Card>
      <h2 className="text-xl font-bold text-primary mb-4">AI-Powered Portfolio Summary</h2>
      <p className="text-neutral mb-4">
        Generate a professional summary of your achievements based on your verified activities. Perfect for your resume or LinkedIn profile!
      </p>
      <Button variant="secondary" onClick={handleGenerateSummary} isLoading={isLoading}>
        {summary ? 'Regenerate Summary' : 'Generate with AI'}
      </Button>
      {summary && (
        <div className="mt-4 p-4 bg-gray-100 rounded-md border border-gray-200">
          <p className="text-neutral whitespace-pre-wrap">{summary}</p>
        </div>
      )}
    </Card>
  );
};
