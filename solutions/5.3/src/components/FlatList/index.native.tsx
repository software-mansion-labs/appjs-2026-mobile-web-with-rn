import * as React from 'react';
import {FlatList as RNFlatList, type FlatListProps as RNFlatListProps} from 'react-native';
import {FlatListProps} from './types';
import {compat} from 'react-strict-dom';

export function FlatList<T>({style, ...rest}: FlatListProps<T>) {
  return (
    <compat.native style={style}>
      {(nativeProps: {style: RNFlatListProps<T>['style']}) => (
        <RNFlatList
          {...(rest as RNFlatListProps<T>)}
          contentContainerStyle={nativeProps.style}
        />
      )}
    </compat.native>
  );
}
