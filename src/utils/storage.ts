import { BlogPost } from '@/types/blog';

const BLOG_POSTS_KEY = 'blog-posts';

export const blogStorage = {
  getAllPosts(): BlogPost[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(BLOG_POSTS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading blog posts from localStorage:', error);
      return [];
    }
  },

  savePost(post: BlogPost): void {
    if (typeof window === 'undefined') return;
    
    try {
      const posts = this.getAllPosts();
      const existingIndex = posts.findIndex(p => p.id === post.id);
      
      if (existingIndex >= 0) {
        posts[existingIndex] = post;
      } else {
        posts.unshift(post);
      }
      
      localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(posts));
    } catch (error) {
      console.error('Error saving blog post to localStorage:', error);
    }
  },

  getPostById(id: string): BlogPost | undefined {
    return this.getAllPosts().find(post => post.id === id);
  },

  deletePost(id: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const posts = this.getAllPosts().filter(post => post.id !== id);
      localStorage.setItem(BLOG_POSTS_KEY, JSON.stringify(posts));
    } catch (error) {
      console.error('Error deleting blog post from localStorage:', error);
    }
  }
};