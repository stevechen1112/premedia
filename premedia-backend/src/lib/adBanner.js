export const DEFAULT_AD_BANNER = {
  mode: 'placeholder',
  title: 'ADVERTISING SPACE',
  imageUrl: '',
  linkUrl: '',
};

export async function getAdBanner(prisma) {
  const setting = await prisma.siteSetting.findUnique({ where: { key: 'adBanner' } });
  if (!setting) return DEFAULT_AD_BANNER;
  try {
    return { ...DEFAULT_AD_BANNER, ...JSON.parse(setting.value) };
  } catch {
    return DEFAULT_AD_BANNER;
  }
}
