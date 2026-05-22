import {View, Text, Pressable} from 'react-native';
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

const cardBorderByTier: Record<Tier, string> = {
  Free: 'border-tier-free',
  Premium: 'border-tier-premium',
  Pro: 'border-tier-pro',
};

const badgeBgByTier: Record<Tier, string> = {
  Free: 'bg-tier-bg-free',
  Premium: 'bg-tier-bg-premium',
  Pro: 'bg-tier-bg-pro',
};

const badgeTextByTier: Record<Tier, string> = {
  Free: 'text-tier-free',
  Premium: 'text-tier-premium',
  Pro: 'text-tier-pro',
};

const ctaBgByTier: Record<Tier, string> = {
  Free: 'bg-tier-free hover:opacity-90',
  Premium: 'bg-tier-premium hover:opacity-90',
  Pro: 'bg-tier-pro hover:opacity-90',
};

export default function SubscriptionTierCardNativeWind({
  tier,
  name,
  renewalDate,
  onManagePress,
}: SubscriptionTierCardProps) {
  return (
    <View
      className={`bg-surface rounded-lg border-2 p-lg w-full max-w-[500px] ${cardBorderByTier[tier]}`}
    >
      <View
        className={`flex-row items-center self-start gap-xs px-md py-xs rounded-pill mb-md ${badgeBgByTier[tier]}`}
      >
        <FontAwesome5
          name={iconByTier[tier]}
          size={12}
          color={accentByTier[tier]}
        />
        <Text className={`text-[12px] font-bold ${badgeTextByTier[tier]}`}>
          {labelByTier[tier]}
        </Text>
      </View>

      <Text className="text-[20px] font-bold text-text">{name}</Text>
      <Text className="text-[14px] text-text-muted mt-xs mb-lg">
        {renewalDate ? `Renews ${renewalDate}` : 'No active subscription'}
      </Text>

      <Pressable
        onPress={onManagePress}
        className={`flex-row items-center justify-center gap-xs py-md px-lg rounded-md self-stretch sm:self-end sm:w-[200px] active:scale-[0.98] ${ctaBgByTier[tier]}`}
      >
        <Text className="text-white font-semibold text-[16px]">{ctaLabelByTier[tier]}</Text>
        <FontAwesome5
          name="arrow-right"
          size={12}
          color="#fff"
        />
      </Pressable>
    </View>
  );
}
