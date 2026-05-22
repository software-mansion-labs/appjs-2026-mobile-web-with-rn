import {View, Text, StyleSheet, Pressable, useWindowDimensions} from 'react-native';
import {FontAwesome5} from '@expo/vector-icons';
import {
  labelByTier,
  iconByTier,
  ctaLabelByTier,
  accentByTier,
  type Tier,
} from '@/config/tierConfig';

const SM_BREAKPOINT = 600;

interface SubscriptionTierCardProps {
  tier: Tier;
  name: string;
  renewalDate?: string;
  onManagePress?: () => void;
}

const badgeBgByTier: Record<Tier, string> = {
  Free: '#f0f0f0',
  Premium: '#FFE6D6',
  Pro: '#EFE5FB',
};

export default function SubscriptionTierCard({
  tier,
  name,
  renewalDate,
  onManagePress,
}: SubscriptionTierCardProps) {
  const accent = accentByTier[tier];
  const {width} = useWindowDimensions();
  const isWide = width >= SM_BREAKPOINT;

  return (
    <View style={[styles.card, {borderColor: accent}]}>
      <View style={[styles.badge, {backgroundColor: badgeBgByTier[tier]}]}>
        <FontAwesome5
          name={iconByTier[tier]}
          size={12}
          color={accent}
        />
        <Text style={[styles.badgeText, {color: accent}]}>{labelByTier[tier]}</Text>
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.subline}>
        {renewalDate ? `Renews ${renewalDate}` : 'No active subscription'}
      </Text>

      <Pressable
        onPress={onManagePress}
        style={({pressed, hovered}) => [
          styles.cta,
          isWide && styles.ctaWide,
          {backgroundColor: accent},
          hovered && styles.ctaHover,
          pressed && styles.ctaPressed,
        ]}
      >
        <Text style={styles.ctaText}>{ctaLabelByTier[tier]}</Text>
        <FontAwesome5
          name="arrow-right"
          size={12}
          color="#fff"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    width: '100%',
    maxWidth: 500,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 99,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    color: '#222',
    fontWeight: 'bold',
  },
  subline: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
    marginBottom: 16,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  ctaWide: {
    alignSelf: 'flex-end',
    width: 200,
  },
  ctaHover: {
    opacity: 0.9,
  },
  ctaPressed: {
    transform: [{scale: 0.98}],
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
