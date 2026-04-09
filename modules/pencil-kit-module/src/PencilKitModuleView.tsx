import { requireNativeView } from 'expo';
import * as React from 'react';

import { PencilKitModuleViewProps } from './PencilKitModule.types';

const NativeView: React.ComponentType<PencilKitModuleViewProps> =
  requireNativeView('PencilKitModule');

export default function PencilKitModuleView(props: PencilKitModuleViewProps) {
  return <NativeView {...props} />;
}
