import {Linking} from 'react-native';
import {css, html} from 'react-strict-dom';
import {tokens} from '../config/vars.css';

export default function AddActivityScreen() {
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
  link: {
    color: tokens.accent,
    textDecorationLine: 'underline',
    cursor: 'pointer',
  },
});
