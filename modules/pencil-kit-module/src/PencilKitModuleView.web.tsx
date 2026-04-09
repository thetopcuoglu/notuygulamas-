import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PencilKitModuleViewProps } from './PencilKitModule.types';

export default function PencilKitModuleView({ style }: PencilKitModuleViewProps) {
  return (
    <View style={[styles.box, style]}>
      <Text style={styles.txt}>PencilKit web’de desteklenmez. iOS geliştirme derlemesi kullanın.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  txt: {
    fontSize: 15,
    color: '#3C3C43',
    textAlign: 'center',
  },
});
