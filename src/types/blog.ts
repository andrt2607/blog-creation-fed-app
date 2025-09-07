import { z } from 'zod';

export const BlogCategories = ['Tech', 'Lifestyle', 'Business'] as const;
export type BlogCategory = typeof BlogCategories[number];

export const BlogFormSchema = z.object({
  title: z.string().min(1, 'Blog title is required'),
  author: z.string().min(1, 'Author name is required'),
  summary: z.string().min(1, 'Blog summary is required'),
  category: z.enum(BlogCategories),
  content: z.string().min(1, 'Blog content is required'),
});

export type BlogFormData = z.infer<typeof BlogFormSchema>;

export interface BlogPost extends BlogFormData {
  id: string;
  createdAt: string;
}

export interface WizardStep {
  title: string;
  description: string;
  fields: (keyof BlogFormData)[];
}

export const wizardSteps: WizardStep[] = [
  {
    title: 'Blog Metadata',
    description: 'Enter the basic information for your blog post',
    fields: ['title', 'author'],
  },
  {
    title: 'Blog Summary & Category',
    description: 'Add a summary and select a category',
    fields: ['summary', 'category'],
  },
  {
    title: 'Blog Content',
    description: 'Write your blog post content',
    fields: ['content'],
  },
  {
    title: 'Review & Submit',
    description: 'Review your blog post before publishing',
    fields: [],
  },
];