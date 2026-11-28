export function renderHeroPlate(o: { title: string; kicker?: string; note?: string; accent?: string; width?: number; height?: number }): Promise<Buffer>;
export function renderOgCard(o: { title: string; tagline?: string; facts?: [string, string][]; site?: string; accent?: string }): Promise<Buffer>;
