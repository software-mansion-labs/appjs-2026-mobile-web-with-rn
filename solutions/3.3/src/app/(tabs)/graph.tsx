import {View, StyleSheet, Text} from 'react-native';
import GraphChart from '@/components/GraphChart';
import {getStepsData, StepsPerMonth} from '@/libs/data/dataRepository';
import {useState} from 'react';

export default function Graph() {
  const [selected, setSelected] = useState<StepsPerMonth | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.graph}>
        <GraphChart
          data={getStepsData()}
          onBarClick={setSelected}
        />
      </View>
      <View style={styles.card}>
        {selected ? (
          <>
            <Text style={styles.cardLabel}>{selected.label}</Text>
            <Text style={styles.cardValue}>{selected.avg.toLocaleString()} avg steps/day</Text>
          </>
        ) : (
          <Text style={styles.cardPlaceholder}>Tap a bar to see details</Text>
        )}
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
  card: {
    gap: 4,
    marginTop: 24,
    width: '100%',
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: 'gainsboro',
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  cardValue: {
    fontSize: 14,
    color: '#475569',
  },
  cardPlaceholder: {
    fontSize: 14,
    color: '#475569',
  },
});
