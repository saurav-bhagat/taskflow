// NativeWind fallback typings to allow `className` on React Native components
// This avoids hard dependency on nativewind/types during editor time.
import 'react-native';

declare module 'react-native' {
  interface ViewProps { className?: string }
  interface TextProps { className?: string }
  interface PressableProps { className?: string }
  interface ScrollViewProps { className?: string }
  interface FlatListProps<ItemT> { className?: string }
} 