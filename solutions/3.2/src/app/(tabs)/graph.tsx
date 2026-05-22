import {View, StyleSheet} from 'react-native';
import GraphChart from '@/components/GraphChart';
import {getStepsData} from '@/libs/data/dataRepository';

export default function Graph() {
  return (
    <View style={styles.container}>
      <View style={styles.graph}>
        <GraphChart data={getStepsData()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  graph: {
    width: '100%',
    height: 400,
  },
});
