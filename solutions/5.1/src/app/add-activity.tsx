import {css, html} from 'react-strict-dom';
import {tokens} from '../config/vars.css';

export default function AddActivityScreen() {
  return (
    <html.div style={styles.screen}>
      <html.div style={styles.header}>
        <html.h1 style={styles.title}>This screen allows you to add a new exercise!</html.h1>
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
});
