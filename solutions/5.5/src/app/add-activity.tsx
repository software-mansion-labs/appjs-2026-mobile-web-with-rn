import {useRouter} from 'expo-router';
import {useState} from 'react';
import {Linking} from 'react-native';
import {css, html} from 'react-strict-dom';
import {tokens} from '../config/vars.css';
import {FlatList} from '../components/FlatList';
import {ACTIVITY_TYPES} from '@/libs/data/activityTypes';
import ActivityTypeItem from '@/components/activity/ActivityTypeItem';

export default function AddActivityScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [type, setType] = useState('');

  const canSubmit = name.trim().length > 0 && type.length > 0;

  return (
    <html.div style={styles.screen}>
      <html.div style={styles.header}>
        <html.h1 style={styles.title}>This screen allows you to add a new exercise!</html.h1>
      </html.div>
      <html.p style={styles.subtitle}>
        Not sure which activity to pick?{' '}
        <html.a
          style={styles.link}
          onClick={() =>
            Linking.openURL('https://en.wikipedia.org/wiki/List_of_exercise_activities')
          }
        >
          Learn more
        </html.a>{' '}
        about activity types
      </html.p>

      <html.div style={styles.section}>
        <html.label style={styles.label}>Activity type</html.label>
        <html.div style={styles.typeList}>
          <FlatList
            horizontal
            style={styles.typeListContent}
            data={ACTIVITY_TYPES}
            renderItem={({item}) => (
              <ActivityTypeItem
                item={item}
                selected={type === item.id}
                onPress={() => setType(item.id)}
              />
            )}
          />
        </html.div>
      </html.div>

      <html.div style={styles.field}>
        <html.label style={styles.label}>Name</html.label>
        <html.input
          style={styles.input}
          value={name}
          onChange={(e: {target: {value: string}}) => setName(e.target.value)}
          placeholder="Morning run"
        />
      </html.div>

      <html.button
        style={[styles.submit, !canSubmit && styles.submitDisabled]}
        onClick={router.back}
        disabled={!canSubmit}
      >
        <html.span style={styles.submitLabel}>Save activity</html.span>
      </html.button>
    </html.div>
  );
}

const styles = css.create({
  screen: {
    display: 'flex',
    flexDirection: 'column',
    paddingInline: 24,
    paddingBlock: 24,
    backgroundColor: tokens.background,
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBlockEnd: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: tokens.foreground,
  },
  subtitle: {
    fontSize: 13,
    color: tokens.muted,
    marginBlockEnd: 20,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    marginBlockEnd: 20,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    marginBlockEnd: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: tokens.foreground,
    marginBlockEnd: 6,
  },
  input: {
    outlineColor: {
      default: 'transparent',
      ':focus': tokens.accent,
    },
    outlineWidth: 2,
    outlineStyle: 'solid',
    outlineOffset: 2,
    borderColor: {
      default: tokens.border,
      ':focus': tokens.accent,
    },
    borderWidth: 1,
    borderRadius: 8,
    paddingInline: 12,
    paddingBlock: 10,
    fontSize: 16,
    color: tokens.foreground,
    backgroundColor: 'transparent',
    '::placeholder': {
      color: tokens.muted,
    },
  },
  typeList: {
    display: 'flex',
    flexDirection: 'column',
  },
  typeListContent: {
    display: 'flex',
    flexShrink: 0,
    gap: '8px',
    backgroundColor: tokens.border,
    borderRadius: '12px',
    paddingInline: '8px',
    paddingBlock: '8px',
  },
  submit: {
    backgroundColor: tokens.accent,
    borderRadius: 8,
    paddingInline: 16,
    paddingBlock: 14,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    transitionProperty: 'transform, opacity',
    transitionDuration: '120ms',
    transform: {
      default: 'scale(1)',
      ':hover': 'scale(1.02)',
    },
  },
  submitDisabled: {
    opacity: 0.4,
  },
  submitLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    color: tokens.accent,
    textDecorationLine: 'underline',
    cursor: 'pointer',
  },
});
