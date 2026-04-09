import { Platform } from 'react-native';
import { createMMKV } from 'react-native-mmkv';

import type { StateStorage } from 'zustand/middleware';

/** AES-128 için 16 baytlık anahtar — üretimde SecureStore ile yönetilmeli */
const MMKV_ENCRYPTION_KEY = 'K0kal1Dizini16!!';

function createNativeStorage(): StateStorage {
  const mmkv = createMMKV({
    id: 'notdefterim-library',
    encryptionKey: MMKV_ENCRYPTION_KEY,
    encryptionType: 'AES-128',
  });

  return {
    getItem: (name) => mmkv.getString(name) ?? null,
    setItem: (name, value) => {
      mmkv.set(name, value);
    },
    removeItem: (name) => {
      mmkv.remove(name);
    },
  };
}

/** Web’de MMKV şifreleme desteklenmez; yerel kalıcılık için localStorage kullanılır */
function createWebStorage(): StateStorage {
  return {
    getItem: (name) => {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(name);
    },
    setItem: (name, value) => {
      localStorage.setItem(name, value);
    },
    removeItem: (name) => {
      localStorage.removeItem(name);
    },
  };
}

export const libraryPersistStorage: StateStorage =
  Platform.OS === 'web' ? createWebStorage() : createNativeStorage();
