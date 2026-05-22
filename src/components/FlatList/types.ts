import * as React from 'react';
import {html} from 'react-strict-dom';

type RSDStyle = React.ComponentProps<typeof html.div>['style'];
export type FlatListProps<T> = {
  data: readonly T[];
  renderItem: (info: {item: T; index: number}) => React.ReactNode;
  style?: RSDStyle;
  horizontal?: boolean;
};
