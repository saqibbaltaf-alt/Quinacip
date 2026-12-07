export type StoryCategory = 'semua' | 'pelukan' | 'perhatian' | 'harapan';

export interface PhotoStory {
  id: string;
  chapter: string;
  category: Exclude<StoryCategory, 'semua'>;
  categoryLabel: string;
  title: string;
  quoteShort: string;
  message: string;
  imageUrl: string;
  imageAlt: string;
  mediaType?: 'image' | 'video';
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  aspectClass: string;
  dateNote: string;
}

export interface CareReminder {
  id: string;
  text: string;
  replyWhenChecked: string;
}

export interface PersonalizationConfig {
  recipientName: string;
  senderName: string;
}
