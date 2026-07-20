export function getBrandFromHost(host) {
  const hostname = host?.split(':')[0] || ''
  if (hostname.startsWith('noor.')) return 'noor'
  return 'nader'
}
