import {FlatList, Pressable} from 'react-native';
import {Link} from 'expo-router';
import {getActivities} from '@/libs/data/dataRepository';
import Activity from '@/components/activity/Activity';

export default function ActivityList() {
  const activities = getActivities();

  return (
    <FlatList
      data={activities}
      renderItem={(activityData) => (
        <Link
          href={`/activity/${activityData.item.activityId}`}
          asChild
        >
          <Pressable>
            <Activity activity={activityData.item} />
          </Pressable>
        </Link>
      )}
    />
  );
}
