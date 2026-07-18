import { View } from 'react-native';

interface Props {
  pct: number;
  color: string;
  trackColor: string;
  width?: number | `${number}%`;
  height?: number;
}

export function ProgressBar({ pct, color, trackColor, width = '100%', height = 4 }: Props) {
  const clamped = Math.min(100, Math.max(0, pct));
  return (
    <View style={{ width, height, borderRadius: height / 2, backgroundColor: trackColor, overflow: 'hidden' }}>
      <View style={{ height: '100%', borderRadius: height / 2, backgroundColor: color, width: `${clamped}%` }} />
    </View>
  );
}
