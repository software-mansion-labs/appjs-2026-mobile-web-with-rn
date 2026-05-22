export type Tier = 'Free' | 'Premium' | 'Pro';

export const labelByTier: Record<Tier, string> = {
  Free: 'FREE',
  Premium: 'PREMIUM',
  Pro: 'PRO',
};

export const iconByTier: Record<Tier, 'user' | 'star' | 'crown'> = {
  Free: 'user',
  Premium: 'star',
  Pro: 'crown',
};

export const ctaLabelByTier: Record<Tier, string> = {
  Free: 'Upgrade',
  Premium: 'Manage Plan',
  Pro: 'Manage Plan',
};

export const accentByTier: Record<Tier, string> = {
  Free: '#888',
  Premium: '#FF5500',
  Pro: '#7B3FE4',
};
