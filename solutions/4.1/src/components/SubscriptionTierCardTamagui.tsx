import {styled, View, Text} from '@tamagui/core';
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

const Card = styled(View, {
  backgroundColor: '$surface',
  borderRadius: '$lg',
  borderWidth: 2,
  padding: '$lg',
  width: '100%',
  maxWidth: 500,
  variants: {
    tier: {
      Free: {borderColor: '$tierFree'},
      Premium: {borderColor: '$tierPremium'},
      Pro: {borderColor: '$tierPro'},
    },
  } as const,
});

const Badge = styled(View, {
  flexDirection: 'row',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: '$xs',
  paddingVertical: '$xs',
  paddingHorizontal: '$md',
  borderRadius: '$pill',
  marginBottom: '$md',
  variants: {
    tier: {
      Free: {backgroundColor: '$tierFreeBg'},
      Premium: {backgroundColor: '$tierPremiumBg'},
      Pro: {backgroundColor: '$tierProBg'},
    },
  } as const,
});

const BadgeText = styled(Text, {
  fontSize: 12,
  fontWeight: 'bold',
  variants: {
    tier: {
      Free: {color: '$tierFree'},
      Premium: {color: '$tierPremium'},
      Pro: {color: '$tierPro'},
    },
  } as const,
});

const Name = styled(Text, {
  fontSize: 20,
  fontWeight: 'bold',
  color: '$text',
});

const Subline = styled(Text, {
  fontSize: 14,
  color: '$textMuted',
  marginTop: '$xs',
  marginBottom: '$lg',
});

const CTA = styled(View, {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$xs',
  paddingVertical: '$md',
  paddingHorizontal: '$lg',
  borderRadius: '$md',
  alignSelf: 'stretch',
  hoverStyle: {opacity: 0.9},
  pressStyle: {scale: 0.98},
  $sm: {
    alignSelf: 'flex-end',
    width: 200,
  },
  variants: {
    tier: {
      Free: {backgroundColor: '$tierFree'},
      Premium: {backgroundColor: '$tierPremium'},
      Pro: {backgroundColor: '$tierPro'},
    },
  } as const,
});

const CTAText = styled(Text, {
  color: '#fff',
  fontWeight: '600',
  fontSize: 16,
});

export default function SubscriptionTierCardTamagui({
  tier,
  name,
  renewalDate,
  onManagePress,
}: SubscriptionTierCardProps) {
  return (
    <Card tier={tier}>
      <Badge tier={tier}>
        <FontAwesome5
          name={iconByTier[tier]}
          size={12}
          color={accentByTier[tier]}
        />
        <BadgeText tier={tier}>{labelByTier[tier]}</BadgeText>
      </Badge>
      <Name>{name}</Name>
      <Subline>{renewalDate ? `Renews ${renewalDate}` : 'No active subscription'}</Subline>
      <CTA
        tier={tier}
        onPress={onManagePress}
      >
        <CTAText>{ctaLabelByTier[tier]}</CTAText>
        <FontAwesome5
          name="arrow-right"
          size={12}
          color="#fff"
        />
      </CTA>
    </Card>
  );
}
