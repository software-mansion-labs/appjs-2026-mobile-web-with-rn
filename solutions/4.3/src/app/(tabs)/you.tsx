import {ScrollView, StyleSheet} from 'react-native';
import SubscriptionTierCard from '@/components/SubscriptionTierCard';
import SubscriptionTierCardTamagui from '@/components/SubscriptionTierCardTamagui';
import SubscriptionTierCardNativeWind from '@/components/SubscriptionTierCardNativeWind';
import SubscriptionTierCardUnistyles from '@/components/SubscriptionTierCardUnistyles';

export default function You() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <SubscriptionTierCard
        tier="Free"
        name="Jane Doe"
      />
      <SubscriptionTierCard
        tier="Premium"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />
      <SubscriptionTierCard
        tier="Pro"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />

      <SubscriptionTierCardTamagui
        tier="Free"
        name="Jane Doe"
      />
      <SubscriptionTierCardTamagui
        tier="Premium"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />
      <SubscriptionTierCardTamagui
        tier="Pro"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />

      <SubscriptionTierCardNativeWind
        tier="Free"
        name="Jane Doe"
      />
      <SubscriptionTierCardNativeWind
        tier="Premium"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />
      <SubscriptionTierCardNativeWind
        tier="Pro"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />

      <SubscriptionTierCardUnistyles
        tier="Free"
        name="Jane Doe"
      />
      <SubscriptionTierCardUnistyles
        tier="Premium"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />
      <SubscriptionTierCardUnistyles
        tier="Pro"
        name="Jane Doe"
        renewalDate="May 24, 2026"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 16,
    gap: 16,
    alignItems: 'center',
  },
});
