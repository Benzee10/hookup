/**
 * Community directory — edit this array to manage the website.
 * platform: 'telegram' | 'whatsapp'; type: 'channel' | 'group'.
 * Set published to false to hide an entry. order controls its position within its platform.
 * Optional: category, keywords (array of strings), memberCount (real numbers only), featured.
 * Use actual invitation URLs only. Changes require a new static build/deployment.
 */
export const communities = [
  {
    id: 'telegram-community',
    name: 'Telegram Community',
    platform: 'telegram',
    type: 'channel',
    description: 'Join the private Telegram channel for community updates and content.',
    image: 'https://imagex1.sx.cdn.live/images/pinporn/2022/03/19/26898223.gif?width=460',
    category: 'Community',
    inviteUrl: 'https://t.me/beaifuloul',
    keywords: ['private', 'channel'],
    featured: false,
    published: true,
    order: 1,
  },
  {
    id: 'whatsapp-group',
    name: 'WhatsApp Group',
    platform: 'whatsapp',
    type: 'group',
    description: 'Join the group chat to connect and share with the community.',
    image: 'https://imagex1.sx.cdn.live/images/pinporn/2022/01/30/26640740.gif?width=460',
    category: 'Community',
    inviteUrl: 'https://vip-redirect.vercel.app',
    keywords: ['chat', 'group'],
    featured: false,
    published: true,
    order: 1,
  },
];
