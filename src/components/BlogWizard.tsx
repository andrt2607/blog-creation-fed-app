'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BlogFormData, BlogFormSchema, BlogCategories, wizardSteps } from '@/types/blog';
import { blogStorage } from '@/utils/storage';
import { generateId } from '@/utils/id';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';

export function BlogWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<BlogFormData>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof BlogFormData, string>>>({});

  const updateFormData = (field: keyof BlogFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateCurrentStep = (): boolean => {
    const step = wizardSteps[currentStep];
    const newErrors: Partial<Record<keyof BlogFormData, string>> = {};
    let isValid = true;

    step.fields.forEach(field => {
      const value = formData[field] || '';
      try {
        BlogFormSchema.shape[field].parse(value);
      } catch (error: unknown) {
        if (error && typeof error === 'object' && 'issues' in error && Array.isArray(error.issues) && error.issues[0]?.message) {
          newErrors[field] = error.issues[0].message;
        } else {
          newErrors[field] = `${field} is required`;
        }
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, wizardSteps.length - 1));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    try {
      const validatedData = BlogFormSchema.parse(formData);
      const newPost = {
        ...validatedData,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      
      blogStorage.savePost(newPost);
      router.push('/');
    } catch (error) {
      console.error('Validation error:', error);
    }
  };

  const handleCancel = () => {
    router.push('/');
  };

  const renderStepContent = () => {
    
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <Input
              label="Blog Title"
              value={formData.title || ''}
              onChange={(e) => updateFormData('title', e.target.value)}
              error={errors.title}
              placeholder="Enter your blog title"
            />
            <Input
              label="Author Name"
              value={formData.author || ''}
              onChange={(e) => updateFormData('author', e.target.value)}
              error={errors.author}
              placeholder="Enter author name"
            />
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <Textarea
              label="Blog Summary"
              value={formData.summary || ''}
              onChange={(e) => updateFormData('summary', e.target.value)}
              error={errors.summary}
              placeholder="Write a brief summary of your blog post"
              rows={4}
            />
            <Select
              label="Blog Category"
              value={formData.category || ''}
              onChange={(e) => updateFormData('category', e.target.value)}
              error={errors.category}
              options={BlogCategories.map(cat => ({ value: cat, label: cat }))}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <Textarea
              label="Blog Content"
              value={formData.content || ''}
              onChange={(e) => updateFormData('content', e.target.value)}
              error={errors.content}
              placeholder="Write your blog post content here..."
              rows={12}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-lg mb-4">Review Your Blog Post</h3>
              <div className="space-y-3">
                <div>
                  <strong>Title:</strong> {formData.title}
                </div>
                <div>
                  <strong>Author:</strong> {formData.author}
                </div>
                <div>
                  <strong>Category:</strong> {formData.category}
                </div>
                <div>
                  <strong>Summary:</strong> {formData.summary}
                </div>
                <div>
                  <strong>Content:</strong>
                  <p className="mt-1 text-sm text-gray-700 max-h-32 overflow-y-auto">
                    {formData.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const step = wizardSteps[currentStep];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Create Blog Post</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Step {currentStep + 1} of {wizardSteps.length}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
              className="text-gray-600 hover:text-gray-800"
            >
              Cancel
            </Button>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mb-6">
          {wizardSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full ${
                index <= currentStep ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{step.title}</h2>
          <p className="text-gray-600 mt-1">{step.description}</p>
        </div>
      </div>

      <div className="min-h-[400px]">
        {renderStepContent()}
      </div>

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Back
        </Button>
        
        {currentStep === wizardSteps.length - 1 ? (
          <Button onClick={handleSubmit}>
            Publish Blog Post
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
}