
import type { Ebook } from './types';

export const MOCK_EBOOKS: Ebook[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    author: 'Jane Doe',
    description: 'A deep dive into advanced patterns and techniques for building scalable React applications.',
    coverImageUrl: 'https://picsum.photos/seed/react/400/600',
    fileUrl: 'about:blank' 
  },
  {
    id: '2',
    title: 'The Art of TypeScript',
    author: 'John Smith',
    description: 'Master the TypeScript language from the fundamentals to advanced concepts like decorators and generics.',
    coverImageUrl: 'https://picsum.photos/seed/typescript/400/600',
    fileUrl: 'about:blank'
  },
  {
    id: '3',
    title: 'Tailwind CSS for Designers',
    author: 'Emily White',
    description: 'Learn how to design and build beautiful, custom user interfaces without writing a single line of custom CSS.',
    coverImageUrl: 'https://picsum.photos/seed/tailwind/400/600',
    fileUrl: 'about:blank'
  },
  {
    id: '4',
    title: 'Fundamentals of UI/UX',
    author: 'Michael Brown',
    description: 'Explore the core principles of user interface and user experience design to create intuitive and engaging products.',
    coverImageUrl: 'https://picsum.photos/seed/uiux/400/600',
    fileUrl: 'about:blank'
  }
];
