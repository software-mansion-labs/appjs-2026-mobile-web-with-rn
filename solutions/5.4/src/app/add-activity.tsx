import {useState} from 'react';
import {Linking} from 'react-native';
import {css, html} from 'react-strict-dom';
import {tokens} from '../config/vars.css';
import {FlatList} from '../components/FlatList';
import {ACTIVITY_TYPES} from '@/libs/data/activityTypes';
import ActivityTypeItem from '@/components/activity/ActivityTypeItem';

export default function AddActivityScreen() {
  const [name, setName] = useState('');
  const [type, setType] = useState('');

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
  link: {
    color: tokens.accent,
    textDecorationLine: 'underline',
    cursor: 'pointer',
  },
});
