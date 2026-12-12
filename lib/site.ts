export const company = {
  thaiName: 'บริษัท ดีไซน์ วันไลฟ์ จำกัด',
  englishName: 'Design onelife Co., Ltd.',
  registration: '0635569002132',
  phone: '0835239961',
  email: 'designone@hotmail.com',
  address: '703 หมู่ที่ 2 ตำบลแม่กาษา อำเภอแม่สอด จังหวัดตาก',
  description: 'ออกแบบกราฟิก โลโก้สินค้า ตราปั๊ม สัญลักษณ์ และสื่อสิ่งพิมพ์ทุกรูปแบบ',
};

const normalizeOrigin = (value: string | undefined, fallback: string) => {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

export const siteUrl = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL, 'http://localhost:3001');
export const ogImageHost = normalizeOrigin(process.env.NEXT_PUBLIC_OG_IMAGE_HOST, siteUrl);
