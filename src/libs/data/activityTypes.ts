export const ACTIVITY_TYPES = [
  {id: 'run', label: 'Run', emoji: '🏃'},
  {id: 'swim', label: 'Swim', emoji: '🏊'},
  {id: 'cycle', label: 'Cycle', emoji: '🚴'},
  {id: 'tennis', label: 'Tennis', emoji: '🎾'},
  {id: 'yoga', label: 'Yoga', emoji: '🧘'},
  {id: 'hike', label: 'Hike', emoji: '🥾'},
  {id: 'hiit', label: 'HIIT', emoji: '💪'},
] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number];
