// WhatsApp Configuration
// Get WhatsApp number from environment variable with fallback
// Format: number without + sign and spaces (e.g., 41791386037 for +41 79 138 60 37)
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "41791386037";

// Email Configuration
export const EMAIL_ADDRESS = "hello@innersoulbright.com";

// Reservation Message - Now handled by i18n
// To get the translated message, use: t('whatsapp.defaultMessage') in components

// Social Media and Contact Links
// Structure is extendible: just add new entries to the object
export type SocialLinkType = 'social' | 'contact';

export interface SocialLink {
  url: string;
  icon?: string; // Name of lucide-react icon
  label: string;
  type: SocialLinkType;
}

export const SOCIAL_LINKS: Record<string, SocialLink> = {
  whatsapp: {
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: 'Phone',
    label: 'WhatsApp',
    type: 'contact',
  },
  email: {
    url: `mailto:${EMAIL_ADDRESS}`,
    icon: 'Mail',
    label: 'Email',
    type: 'contact',
  },
  // To add new social media, simply add here:
  // instagram: {
  //   url: 'https://instagram.com/yourhandle',
  //   icon: 'Instagram',
  //   label: 'Instagram',
  //   type: 'social',
  // },
};

// Helper function to get WhatsApp URL with optional message
export function getWhatsAppUrl(message?: string): string {
  // Default message - if using i18n, pass the translated string from the component
  const defaultMessage = message || "Hello, I would like to book a spiritual consultation.";
  const encodedMessage = encodeURIComponent(defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// Helper function to get all social links (useful for rendering)
export function getSocialLinks(): SocialLink[] {
  return Object.values(SOCIAL_LINKS);
}

// Helper function to get contact links only
export function getContactLinks(): SocialLink[] {
  return Object.values(SOCIAL_LINKS).filter(link => link.type === 'contact');
}

// Helper function to get social media links only
export function getSocialMediaLinks(): SocialLink[] {
  return Object.values(SOCIAL_LINKS).filter(link => link.type === 'social');
}


