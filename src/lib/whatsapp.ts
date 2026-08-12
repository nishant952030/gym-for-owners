import { Member, GymSettings } from './types';
import { formatDateReadable } from './dateUtils';

export function cleanPhoneNumber(phone: string): string {
  // Remove non-numeric characters except +
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  if (cleaned.startsWith('+')) {
    cleaned = cleaned.substring(1);
  } else {
    // If it's a 10-digit number (standard Indian mobile number format), append 91 (India)
    if (cleaned.length === 10) {
      cleaned = '91' + cleaned;
    }
  }

  return cleaned;
}

export function generateWhatsAppMessage(member: Member, settings: GymSettings): string {
  const defaultTemplate = settings.whatsappTemplate || 
    `Hi {name}! 👋 This is a friendly reminder from {gymName}. Your membership fee of {currency}{amount} is due on {dueDate}. Kindly renew your plan to continue your uninterrupted workout sessions! 🏋️‍♂️💪 Thank you!`;

  return defaultTemplate
    .replace('{name}', member.name)
    .replace('{gymName}', settings.gymName || 'FlexFlow Gym')
    .replace('{currency}', settings.currency || '$')
    .replace('{amount}', member.feeAmount.toString())
    .replace('{dueDate}', formatDateReadable(member.nextDueDate));
}

export function getWhatsAppUrl(member: Member, settings: GymSettings): string {
  const phone = cleanPhoneNumber(member.phone);
  const text = encodeURIComponent(generateWhatsAppMessage(member, settings));
  return `https://wa.me/${phone}?text=${text}`;
}

export function getSmsUrl(member: Member, settings: GymSettings): string {
  const phone = cleanPhoneNumber(member.phone);
  const text = encodeURIComponent(generateWhatsAppMessage(member, settings));
  return `sms:${phone}?body=${text}`;
}
