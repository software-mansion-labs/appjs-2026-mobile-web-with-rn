import {css, html} from 'react-strict-dom';
import {type ActivityType as ActivityTypeData} from '@/libs/data/activityTypes';
import {tokens} from '../../config/vars.css';

type Props = {
  item: ActivityTypeData;
  selected: boolean;
  onPress: () => void;
};

export default function ActivityTypeItem({item, selected, onPress}: Props) {
  return (
    <html.button
      style={[styles.chip, selected && styles.chipSelected]}
      onClick={onPress}
    >
      <html.span style={styles.chipEmoji}>{item.emoji}</html.span>
      <html.span style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
        {item.label}
      </html.span>
    </html.button>
  );
}

const styles = css.create({
  chip: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingInline: '16px',
    paddingBlock: '10px',
    borderRadius: '12px',
    backgroundColor: tokens.chipBackground,
    borderWidth: 0,
    gap: '4px',
    cursor: 'pointer',
  },
  chipSelected: {
    backgroundColor: tokens.accent,
  },
  chipEmoji: {
    fontSize: '1.5rem',
  },
  chipLabel: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: tokens.foreground,
  },
  chipLabelSelected: {
    color: tokens.background,
  },
});
