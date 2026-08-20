export type RelationshipType = 'sister' | 'brother' | 'cousin' | 'mentor' | 'bestie';

export type CardThemeType = 'royal-crimson' | 'midnight-gold' | 'mystic-purple' | 'saffron-sunset';

export interface RakhiDesign {
  id: string;
  name: string;
  tag: string;
  description: string;
  symbolism: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  patternType: 'ruby' | 'rudraksha' | 'floral' | 'minimal' | 'sapphire' | 'pearl';
}

export interface WishCardData {
  senderName: string;
  siblingName: string;
  relationship: RelationshipType;
  message: string;
  theme: CardThemeType;
  rakhiDesignId: string;
  date: string;
}

export interface MemoryStory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  iconName: string;
  tag: string;
  accent: string;
}

export interface UserMemory {
  id: string;
  title: string;
  story: string;
  year?: string;
  author: string;
}
