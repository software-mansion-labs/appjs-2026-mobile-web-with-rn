import {View, Text, Pressable} from 'react-native';
import {StyleSheet} from 'react-native-unistyles';
import {FontAwesome5} from '@expo/vector-icons';
import {
  labelByTier,
  iconByTier,
  ctaLabelByTier,
  accentByTier,
  type Tier,
} from '@/config/tierConfig';

interface SubscriptionTierCardProps {
  tier: Tier;
  name: string;
  renewalDate?: string;
  onManagePress?: () => void;
}

export default function SubscriptionTierCardUnistyles({
  tier,
  name,
  renewalDate,
  onManagePress,
}: SubscriptionTierCardProps) {
  styles.useVariants({tier});

  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <FontAwesome5
          name={iconByTier[tier]}
          size={12}
          color={accentByTier[tier]}
        />
        <Text style={styles.badgeText}>{labelByTier[tier]}</Text>
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.subline}>
        {renewalDate ? `Renews ${renewalDate}` : 'No active subscription'}
      </Text>

      <Pressable
        onPress={onManagePress}
        style={({pressed}) => [styles.cta, pressed && styles.ctaPressed]}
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

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 2,
    padding: theme.spacing.lg,
    width: '100%',
    maxWidth: 500,
    variants: {
      tier: {
        Free: {borderColor: theme.colors.tierFree},
        Premium: {borderColor: theme.colors.tierPremium},
        Pro: {borderColor: theme.colors.tierPro},
      },
    },
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.pill,
    marginBottom: theme.spacing.md,
    variants: {
      tier: {
        Free: {backgroundColor: theme.colors.tierFreeBg},
        Premium: {backgroundColor: theme.colors.tierPremiumBg},
        Pro: {backgroundColor: theme.colors.tierProBg},
      },
    },
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    variants: {
      tier: {
        Free: {color: theme.colors.tierFree},
        Premium: {color: theme.colors.tierPremium},
        Pro: {color: theme.colors.tierPro},
      },
    },
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  subline: {
    fontSize: 14,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.md,
    alignSelf: {xs: 'stretch', sm: 'flex-end'},
    width: {sm: 200},
    _web: {
      _hover: {
        opacity: 0.9,
      },
    },
    variants: {
      tier: {
        Free: {backgroundColor: theme.colors.tierFree},
        Premium: {backgroundColor: theme.colors.tierPremium},
        Pro: {backgroundColor: theme.colors.tierPro},
      },
    },
  },
  ctaPressed: {
    transform: [{scale: 0.98}],
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
}));
