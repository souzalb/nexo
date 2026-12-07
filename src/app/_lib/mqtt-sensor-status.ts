import type { MqttSnapshot } from '@/types/mqtt-monitor';

export function getSensorStatus(
  data: MqttSnapshot | null,
  now: number,
  monitorError = false,
) {
  if (!data) return 'waiting';
  if (monitorError || data.status !== 'connected' || !data.subscribed)
    return 'unavailable';

  const tolerance = data.heartbeatSeconds * 1000;
  const lastSignal = Date.parse(data.lastSignalAt ?? data.startedAt);
  if (now - lastSignal > tolerance) return 'stale';

  const reading = data.lastReading;
  if (
    !data.lastSignalAt ||
    !reading ||
    reading.retained ||
    now - Date.parse(reading.receivedAt) > tolerance
  )
    return 'waiting';

  return reading.state === 'DETECTADO' ? 'motion' : 'idle';
}
