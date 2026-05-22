import * as React from 'react';
import {css, html} from 'react-strict-dom';
import {FlatListProps} from './types';

export function FlatList<T>({data, renderItem, style, horizontal}: FlatListProps<T>) {
  return (
    <html.div style={[style, horizontal && styles.horizontalOuter]}>
      {Array.from(data).map((item, index) => (
        <React.Fragment key={index}>{renderItem({item, index})}</React.Fragment>
      ))}
    </html.div>
  );
}

const styles = css.create({
  horizontalOuter: {
    overflowX: 'auto',
  },
});
