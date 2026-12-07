export function isAppleDevice(): boolean {
  if (typeof navigator === 'undefined') return false;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;

  return isIOS || isIPadOS;
}

export function getPlaceMapUrl(place: string): string {
  if (isAppleDevice()) {
    return `https://maps.apple.com/?q=${encodeURIComponent(place)}`;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

export function getDirectionsMapUrl(origin: string, destination: string, walking = true): string {
  if (isAppleDevice()) {
    const walkingMode = walking ? '&dirflg=w' : '';
    return `https://maps.apple.com/?saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(destination)}${walkingMode}`;
  }

  const walkingMode = walking ? '&travelmode=walking' : '';
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}${walkingMode}`;
}

export function getStudioMapUrl(): string {
  return getPlaceMapUrl('Calle de Gaztambide 26, 28015 Madrid');
}

export function getStudioDirectionsUrl(): string {
  return getDirectionsMapUrl('', 'Calle de Gaztambide 26, 28015 Madrid');
}
