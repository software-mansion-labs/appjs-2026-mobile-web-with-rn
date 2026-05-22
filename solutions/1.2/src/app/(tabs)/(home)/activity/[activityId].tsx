import Activity from '@/components/activity/Activity';
import {useLocalSearchParams, Stack} from 'expo-router';
import {ActivityId, getActivityById} from '@/libs/data/dataRepository';
import NotFoundMessage from '@/components/NotFoundMessage';

export default function ActivityScreen() {
  const {activityId} = useLocalSearchParams<{activityId: ActivityId}>();

  const activity = getActivityById(activityId);

  if (!activity) {
    return <NotFoundMessage />;
  }

  return (
    <>
      <Stack.Screen options={{title: activity?.name ?? 'Not found'}} />
      <Activity activity={activity} />
    </>
  );
}
