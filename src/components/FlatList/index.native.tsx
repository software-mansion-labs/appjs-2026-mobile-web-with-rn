import * as React from 'react';
import {FlatList as RNFlatList, type FlatListProps as RNFlatListProps} from 'react-native';
import {FlatListProps} from './types';

export function FlatList<T>({style, ...rest}: FlatListProps<T>) {
  return (
    <RNFlatList
      {...(rest as RNFlatListProps<T>)}
      contentContainerStyle={style as RNFlatListProps<T>['style']}
    />
  );
}
