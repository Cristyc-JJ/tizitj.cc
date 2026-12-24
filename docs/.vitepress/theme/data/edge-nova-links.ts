export const EDGE_NOVA_REGISTER_URLS = [
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
] as const;

export const EDGE_NOVA_DEFAULT_REGISTER_URL: string = EDGE_NOVA_REGISTER_URLS[0];

export function pickRandomEdgeNovaUrl(): string {
  const index = Math.floor(Math.random() * EDGE_NOVA_REGISTER_URLS.length);
  return EDGE_NOVA_REGISTER_URLS[index];
}

export function isEdgeNovaRegisterUrl(href: string | null | undefined): boolean {
  if (!href) return false;
  return /^https:\/\/(?:vip0[123]|cristyc)\.edgenovaaff\.cc\/#\/register\?code=WWiIvxL9$/i.test(
    href.trim()
  );
}
