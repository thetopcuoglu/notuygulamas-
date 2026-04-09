import { Stack } from 'expo-router';

export default function FolderStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'default',
        contentStyle: { backgroundColor: '#FFFFFF' },
      }}
    />
  );
}
