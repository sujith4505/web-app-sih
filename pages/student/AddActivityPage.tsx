
import React, { useState, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { addActivity } from '../../services/mockApiService';
import { generateActivityDescription } from '../../services/geminiService';
import { InputField, TextAreaField } from '../../components/common/InputField';
import { SelectField } from '../../components/common/SelectField';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { ACTIVITY_TYPES } from '../../constants';
import { useNavigate } from 'react-router-dom';
// Fix: Import ActivityType for type casting
import type { ActivityType } from '../../types';

const AddActivityPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    type: ACTIVITY_TYPES[0],
    issuer: '',
    startDate: '',
    endDate: '',
    description: '',
    keyPoints: '' // for AI generation
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerateDescription = useCallback(async () => {
    if (!formData.title || !formData.keyPoints) {
      alert("Please provide a title and some key points to generate a description.");
      return;
    }
    setIsGenerating(true);
    const generatedDesc = await generateActivityDescription(formData.title, formData.type, formData.keyPoints);
    setFormData(prev => ({ ...prev, description: generatedDesc }));
    setIsGenerating(false);
  }, [formData.title, formData.type, formData.keyPoints]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    setSuccess(null);
    try {
      // Fix: Explicitly create payload for addActivity to ensure correct type.
      // This avoids sending extra properties like `keyPoints` and allows casting `type` to `ActivityType`.
      await addActivity({
        title: formData.title,
        type: formData.type as ActivityType,
        issuer: formData.issuer,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description,
        studentId: user.id,
        evidenceUrl: 'https://picsum.photos/200'
      });
      setSuccess('Activity added successfully! Redirecting...');
      setTimeout(() => navigate('/activities'), 2000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-primary mb-6">Add New Activity</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Activity Title" id="title" name="title" value={formData.title} onChange={handleChange} required />
            <SelectField label="Activity Type" id="type" name="type" value={formData.type} onChange={handleChange} required>
              {ACTIVITY_TYPES.map(type => <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>)}
            </SelectField>
            <InputField label="Issuer / Organization" id="issuer" name="issuer" value={formData.issuer} onChange={handleChange} required />
            <InputField label="Start Date" id="startDate" name="startDate" type="date" value={formData.startDate} onChange={handleChange} required />
            <InputField label="End Date" id="endDate" name="endDate" type="date" value={formData.endDate} onChange={handleChange} required />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-primary">
            <h3 className="font-semibold text-primary mb-2">Generate Description with AI</h3>
            <TextAreaField label="Key Points (e.g., 'Led a team of 4', 'Increased efficiency by 15%')" id="keyPoints" name="keyPoints" value={formData.keyPoints} onChange={handleChange} />
            <Button type="button" variant="secondary" onClick={handleGenerateDescription} isLoading={isGenerating} className="mt-2">
              Generate Description
            </Button>
          </div>

          <TextAreaField label="Description" id="description" name="description" value={formData.description} onChange={handleChange} required />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Evidence (PDF, JPG, PNG)</label>
            <input type="file" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-primary hover:file:bg-blue-100"/>
          </div>

          {success && <p className="text-green-600 font-semibold">{success}</p>}
          
          <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting}>
            Submit for Verification
          </Button>
        </form>
      </Card>
    </>
  );
};

export default AddActivityPage;
