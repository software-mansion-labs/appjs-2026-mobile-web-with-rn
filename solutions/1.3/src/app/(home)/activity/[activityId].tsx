import Activity from '@/components/activity/Activity';
import {Stack, useLocalSearchParams} from 'expo-router';
import {ActivityId, getActivityById} from '@/libs/data/dataRepository';
import NotFoundMessage from '@/components/NotFoundMessage';
import WithSidePanel from '@/components/WithSidePanel';

export default function ActivityScreen() {
  const {activityId} = useLocalSearchParams<{activityId: ActivityId}>();
  const activity = getActivityById(activityId);

  const content = activity ? <Activity activity={activity} /> : <NotFoundMessage />;

  return (
    <>
      <Stack.Screen options={{title: activity?.name ?? 'Not found'}} />
      <WithSidePanel>{content}</WithSidePanel>
    </>
  );
}
