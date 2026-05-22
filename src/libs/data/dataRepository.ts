type ActivityId = string;

type Activity = {
  activityId: ActivityId;
  name: string;
  description: string | undefined;
  duration: number; // seconds
  distance: number; // meters
  calories: number;
  photoUrl: string;
  type: string;
  date: string;
};

const activitiesMap: Record<ActivityId, Activity> = {
  act444: {
    activityId: 'act444',
    name: 'Tennis with Mateusz',
    description: 'Match with Mateusz, I won!',
    duration: 4200,
    distance: 3000,
    photoUrl:
      'https://images.unsplash.com/flagged/photo-1576972405668-2d020a01cbfa?w=1000&h=1000&fit=crop',
    type: 'tennis',
    date: '2026-05-21',
    calories: 300,
  },
  act333: {
    activityId: 'act333',
    name: 'Swimming in the lake',
    description: 'Open water swimming in a lake',
    duration: 1500,
    distance: 820,
    photoUrl: 'https://images.unsplash.com/photo-1777730409347-8a42d78b2f22?w=1000&h=1000&fit=crop',
    type: 'swimming',
    date: '2026-05-15',
    calories: 200,
  },
  act222: {
    activityId: 'act222',
    name: 'Evening run',
    description: undefined,
    duration: 3000,
    distance: 6000,
    photoUrl: 'https://images.unsplash.com/photo-1743630738181-b0e26c76c74c?w=1000&h=1000&fit=crop',
    type: 'run',
    date: '2026-04-05',
    calories: 320,
  },
  act111: {
    activityId: 'act111',
    name: 'Morning run',
    description: 'Running running...',
    duration: 1800,
    distance: 3100,
    photoUrl: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=1000&h=1000&fit=crop',
    type: 'run',
    date: '2026-02-02',
    calories: 456,
  },
};

function getActivities() {
  return Object.values(activitiesMap);
}

function getActivityById(id: ActivityId): Activity | undefined {
  return activitiesMap[id];
}

type StepsPerMonth = {
  label: string;
  avg: number;
};

const stepsPerMonth: StepsPerMonth[] = [
  {label: 'Jan', avg: 7240},
  {label: 'Feb', avg: 6890},
  {label: 'Mar', avg: 8150},
  {label: 'Apr', avg: 2000},
  {label: 'May', avg: 9580},
  {label: 'Jun', avg: 10200},
  {label: 'Jul', avg: 11100},
  {label: 'Aug', avg: 10800},
  {label: 'Sep', avg: 9300},
  {label: 'Oct', avg: 8600},
  {label: 'Nov', avg: 7900},
  {label: 'Dec', avg: 7500},
];

function getStepsData() {
  return stepsPerMonth;
}

export {getActivities, getActivityById, getStepsData};
export type {Activity, ActivityId, StepsPerMonth};
