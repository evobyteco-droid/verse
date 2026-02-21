export interface SubBlock {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MainBlock {
  id: string;
  title: string;
  icon: string;
  color: string;
  gradient: string[];
  subBlocks: SubBlock[];
}

export const mainBlocks: MainBlock[] = [
  {
    id: 'mock-tests',
    title: 'Mock Tests',
    icon: 'clipboard-list',
    color: '#F8B4D9',
    gradient: ['#F8B4D9', '#E892C4'],
    subBlocks: [
      { id: 'clat-2025', title: 'CLAT 2025', description: 'Full length mock tests for CLAT 2025', icon: 'document-text' },
      { id: 'clat-2026', title: 'CLAT 2026', description: 'Full length mock tests for CLAT 2026', icon: 'document-text' },
      { id: 'ailet-2025', title: 'AILET 2025', description: 'AILET specific mock tests', icon: 'school' },
      { id: 'slat-2025', title: 'SLAT 2025', description: 'Symbiosis Law Admission Test', icon: 'business' },
    ],
  },
  {
    id: 'sectionals',
    title: 'Sectionals',
    icon: 'grid',
    color: '#E892C4',
    gradient: ['#E892C4', '#D670AF'],
    subBlocks: [
      { id: 'legal-reasoning', title: 'Legal Reasoning', description: 'Sectional tests for Legal Aptitude', icon: 'scale' },
      { id: 'logical-reasoning', title: 'Logical Reasoning', description: 'Critical reasoning and logical tests', icon: 'git-merge' },
      { id: 'english', title: 'English Language', description: 'Reading comprehension and grammar', icon: 'language' },
      { id: 'gk-current', title: 'GK & Current Affairs', description: 'General knowledge sectional tests', icon: 'globe' },
      { id: 'quantitative', title: 'Quantitative Techniques', description: 'Math and data interpretation', icon: 'calculator' },
    ],
  },
  {
    id: 'monthly-magazines',
    title: 'Monthly Magazines',
    icon: 'book',
    color: '#C85C8E',
    gradient: ['#C85C8E', '#558B2F'],
    subBlocks: [
      { id: 'jan-2025', title: 'January 2025', description: 'Complete monthly digest', icon: 'calendar' },
      { id: 'feb-2025', title: 'February 2025', description: 'Complete monthly digest', icon: 'calendar' },
      { id: 'mar-2025', title: 'March 2025', description: 'Complete monthly digest', icon: 'calendar' },
      { id: 'apr-2025', title: 'April 2025', description: 'Complete monthly digest', icon: 'calendar' },
      { id: 'may-2025', title: 'May 2025', description: 'Complete monthly digest', icon: 'calendar' },
      { id: 'current-2024', title: '2024 Archive', description: 'All 2024 magazines', icon: 'archive' },
    ],
  },
  {
    id: 'topic-tests',
    title: 'Topic Tests',
    icon: 'flash',
    color: '#558B2F',
    gradient: ['#558B2F', '#7CB342'],
    subBlocks: [
      { id: 'contract-law', title: 'Contract Law', description: 'Indian Contract Act basics', icon: 'document-lock' },
      { id: 'tort-law', title: 'Tort Law', description: 'Law of Torts fundamentals', icon: 'warning' },
      { id: 'constitutional', title: 'Constitutional Law', description: 'Constitution of India', icon: 'flag' },
      { id: 'criminal-law', title: 'Criminal Law', description: 'IPC basics and fundamentals', icon: 'shield' },
      { id: 'legal-terms', title: 'Legal Terms', description: 'Maxims and legal vocabulary', icon: 'text' },
    ],
  },
  {
    id: 'other-materials',
    title: 'Other Materials',
    icon: 'folder-open',
    color: '#7CB342',
    gradient: ['#7CB342', '#9CCC65'],
    subBlocks: [
      { id: 'gk-compendium', title: 'GK Compendium', description: 'Comprehensive GK notes', icon: 'library' },
      { id: 'vocabulary', title: 'Vocabulary Bank', description: 'Word lists and usage', icon: 'bookmarks' },
      { id: 'math-formulas', title: 'Math Formulas', description: 'Quick reference guide', icon: 'calculator' },
      { id: 'puzzles', title: 'Puzzles & Arrangements', description: 'Practice sets', icon: 'extension-puzzle' },
      { id: 'previous-papers', title: 'Previous Year Papers', description: 'CLAT 2015-2024', icon: 'time' },
    ],
  },
  {
    id: 'lectures',
    title: 'Lectures',
    icon: 'videocam',
    color: '#9CCC65',
    gradient: ['#9CCC65', '#F8B4D9'],
    subBlocks: [
      { id: 'legal-lectures', title: 'Legal Aptitude', description: 'Video lectures on legal reasoning', icon: 'play-circle' },
      { id: 'lr-lectures', title: 'Logical Reasoning', description: 'Critical reasoning concepts', icon: 'play-circle' },
      { id: 'english-lectures', title: 'English', description: 'Grammar and RC strategies', icon: 'play-circle' },
      { id: 'gk-lectures', title: 'GK & CA', description: 'Current affairs and static GK', icon: 'play-circle' },
      { id: 'math-lectures', title: 'Quantitative', description: 'Math shortcuts and tricks', icon: 'play-circle' },
      { id: 'marathon', title: 'Marathon Sessions', description: 'Long revision sessions', icon: 'timer' },
    ],
  },
];

export interface UpdateItem {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  description: string;
}

export const updates: UpdateItem[] = [
  {
    id: '1',
    title: 'CLAT 2025 Crash Course Launch',
    date: '2025-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    description: 'New batch starting from January 20th. Limited seats available!',
  },
  {
    id: '2',
    title: 'New Mock Test Series Available',
    date: '2025-01-12',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    description: '50+ new mock tests added with detailed solutions.',
  },
  {
    id: '3',
    title: 'Current Affairs January Edition',
    date: '2025-01-10',
    imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
    description: 'Complete coverage of January current affairs in magazine format.',
  },
  {
    id: '4',
    title: 'Legal Reasoning Workshop',
    date: '2025-01-08',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800',
    description: 'Special workshop on Contract Law - Recording available now.',
  },
  {
    id: '5',
    title: 'CLAT 2024 Results Celebration',
    date: '2025-01-05',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
    description: 'Congratulations to all our achievers! Top 10 AIR ranks secured.',
  },
];

export interface ContentItem {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  icon: string;
  isNew?: boolean;
  isPremium?: boolean;
}

export const generateContentItems = (category: string, subCategory: string): ContentItem[] => {
  const items: ContentItem[] = [];
  
  for (let i = 1; i <= 12; i++) {
    items.push({
      id: `${category}-${subCategory}-${i}`,
      title: `${subCategory.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} ${i}`,
      subtitle: `${category === 'mock-tests' ? 'Mock Test' : 
                 category === 'sectionals' ? 'Sectional Test' :
                 category === 'topic-tests' ? 'Topic Test' : 'PDF'} Set ${i}`,
      description: `Comprehensive ${subCategory.replace(/-/g, ' ')} material for practice`,
      icon: category === 'lectures' ? 'play-circle' : 'document-text',
      isNew: i <= 3,
      isPremium: i > 8,
    });
  }
  
  return items;
};
