import { Injectable } from '@angular/core';

/** Replace with your WhatsApp number (country code, no + or spaces). Example Egypt: 2010123456789 */
export const WHATSAPP_NUMBER = '2010123456789';

export interface BookingForm {
  name: string;
  age: string;
  weight: string;
  height: string;
  goal: string;
  trainingType: string;
  experience: string;
  phone: string;
}

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  buildBookingMessage(form: BookingForm): string {
    return `السلام عليكم كابتن

الاسم: ${form.name}
العمر: ${form.age}
الوزن: ${form.weight} كجم
الطول: ${form.height} سم
الهدف: ${form.goal}
نوع التدريب: ${form.trainingType}
الخبرة: ${form.experience}
رقم الهاتف: ${form.phone}

أرغب في الحجز.`;
  }

  openWhatsApp(message: string): void {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  openQuickChat(): void {
    const msg = 'السلام عليكم كابتن، أرغب في الاستفسار عن برامج التدريب.';
    this.openWhatsApp(msg);
  }
}
