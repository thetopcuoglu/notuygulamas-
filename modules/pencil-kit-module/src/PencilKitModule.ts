import { NativeModule, requireNativeModule } from 'expo';

/** İleride çizim verisi / dışa aktarma API’leri için yer tutucu */
declare class PencilKitNativeModule extends NativeModule {}

export default requireNativeModule<PencilKitNativeModule>('PencilKitModule');
