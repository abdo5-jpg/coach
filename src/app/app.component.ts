import {
  Component,
  OnInit,
  AfterViewInit,
  HostListener,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  BookingForm,
  WhatsappService,
} from './services/whatsapp.service';

/* jQuery loaded globally via angular.json scripts */
declare const $: any;

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  vip?: boolean;
}

interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

interface Testimonial {
  name: string;
  text: string;
  stars: number;
  image: string;
}

interface Transformation {
  before: string;
  after: string;
  label: string;
  clientName: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('heroVideo') heroVideo?: ElementRef<HTMLVideoElement>;

  loading = true;
  darkMode = true;
  scrollProgress = 0;
  showBackToTop = false;
  mobileMenuOpen = false;
  navScrolled = false;

  typingText = '';
  typingIndex = 0;
  typingDeleting = false;
  typingPhrases = [
    'حوّل جسمك وابدأ نسختك الأفضل',
    'نتائج حقيقية.. التزام حقيقي',
    'مدربك الشخصي الأول',
  ];
  typingPhraseIndex = 0;

  counterClients = 0;
  counterYears = 0;
  counterResults = 0;
  countersAnimated = false;

  sliderPosition = 50;
  galleryIndex = 0;
  testimonialIndex = 0;

  booking: BookingForm = {
    name: '',
    age: '',
    weight: '',
    height: '',
    goal: '',
    trainingType: 'أونلاين',
    experience: 'مبتدئ',
    phone: '',
  };

  bookingError = '';

  pricingPlans: PricingPlan[] = [
    {
      name: 'الباقة الشهرية',
      price: '1,500',
      period: 'جنيه / شهر',
      features: [
        'برنامج تمرين مخصص',
        'متابعة أسبوعية',
        'دعم واتساب',
        'تعديلات على البرنامج',
      ],
    },
    {
      name: 'باقة 3 أشهر',
      price: '3,800',
      period: 'جنيه / 3 أشهر',
      features: [
        'كل مميزات الشهرية',
        'خطة غذائية كاملة',
        'متابعة يومية',
        'خصم 15%',
        'تحليل تقدم شهري',
      ],
    },
    {
      name: 'VIP',
      price: '7,500',
      period: 'جنيه / 3 أشهر',
      vip: true,
      features: [
        'متابعة 24/7',
        'برنامج تمرين + غذاء',
        'مكالمات فيديو أسبوعية',
        'أولوية في الرد',
        'خطة VIP حصرية',
      ],
    },
  ];

  services: ServiceItem[] = [
    { icon: 'fa-dumbbell', title: 'زيادة عضلات', desc: 'برامج بناء عضلات علمية مخصصة لجسمك' },
    { icon: 'fa-fire', title: 'تنشيف', desc: 'تخلص من الدهون مع الحفاظ على العضلات' },
    { icon: 'fa-weight-scale', title: 'خسارة وزن', desc: 'خطط فعّالة لإنقاص الوزن بأمان' },
    { icon: 'fa-apple-whole', title: 'تغذية', desc: 'نظام غذائي متوازن يناسب أهدافك' },
    { icon: 'fa-calendar-check', title: 'متابعة يومية', desc: 'تتبع مستمر لنتائجك وتعديلات فورية' },
    { icon: 'fa-laptop', title: 'أونلاين', desc: 'تدريب عن بُعد من أي مكان في العالم' },
  ];

  whyChoose: string[] = [
    'متابعة شخصية مستمرة',
    'برامج خاصة لكل عميل',
    'نتائج حقيقية مثبتة',
    'دعم دائم عبر واتساب',
    'خبرة +5 سنوات',
    'شهادات معتمدة دولياً',
  ];

  faqs: FaqItem[] = [
    {
      question: 'هل يوجد تدريب أونلاين؟',
      answer:
        'نعم، نوفر تدريب أونلاين كامل مع متابعة يومية عبر واتساب، فيديوهات توضيحية، وتعديل البرنامج حسب تقدمك.',
    },
    {
      question: 'هل يوجد نظام غذائي؟',
      answer:
        'جميع الباقات تشمل إرشادات غذائية، وباقات 3 أشهر و VIP تشمل خطة غذائية مفصلة تناسب هدفك وجسمك.',
    },
    {
      question: 'كم تظهر النتائج؟',
      answer:
        'تبدأ النتائج عادة خلال 4–6 أسابيع مع الالتزام. النتائج الكبيرة تظهر خلال 3 أشهر حسب الهدف والالتزام.',
    },
    {
      question: 'هل التدريب مناسب للمبتدئين؟',
      answer: 'بالتأكيد. نبدأ من مستواك الحالي ونبني برنامجاً تدريجياً آمناً وفعّالاً.',
    },
  ];

  transformations: Transformation[] = [
    {
      before: 'assets/images/transformations/client1-before.jpg',
      after: 'assets/images/transformations/client1-after.jpg',
      clientName: 'أحمد محمود',
      label: 'زيادة عضلات — 12 أسبوع',
    },
    {
      before: 'assets/images/transformations/client2-before.jpg',
      after: 'assets/images/transformations/client2-after.jpg',
      clientName: 'سارة علي',
      label: 'تنشيف — 8 أسابيع',
    },
    {
      before: 'assets/images/transformations/client3-before.jpg',
      after: 'assets/images/transformations/client3-after.jpg',
      clientName: 'محمد حسن',
      label: 'خسارة وزن — 16 أسبوع',
    },
  ];

  galleryImages: string[] = [
    'assets/images/gallery/result-1.jpg',
    'assets/images/gallery/result-2.jpg',
    'assets/images/gallery/result-3.jpg',
    'assets/images/gallery/result-4.jpg',
    'assets/images/gallery/result-5.jpg',
    'assets/images/gallery/result-6.jpg',
  ];

  galleryCaptions: string[] = [
    'نتيجة عميل — بناء عضلات',
    'نتيجة عميلة — تنشيف',
    'نتيجة عميل — خسارة وزن',
    'جلسة تدريب مع الكابتن',
    'تحول جسم كامل',
    'تمرين مكثف — نتائج واضحة',
  ];

  testimonials: Testimonial[] = [
    {
      name: 'أحمد محمود',
      text: 'خلال 3 أشهر غيرت جسمي بالكامل. المتابعة اليومية فرقت معايا جداً.',
      stars: 5,
      image: 'assets/images/clients/ahmed.jpg',
    },
    {
      name: 'سارة علي',
      text: 'أفضل قرار اتخذته. التدريب الأونلاين سهل والنتائج واضحة من أول شهر.',
      stars: 5,
      image: 'assets/images/clients/sara.jpg',
    },
    {
      name: 'محمد حسن',
      text: 'كابتن محترف فعلاً. البرنامج مخصص ومفيش كلام فاضي، نتائج حقيقية.',
      stars: 5,
      image: 'assets/images/clients/mohamed.jpg',
    },
    {
      name: 'ياسمين كريم',
      text: 'خسيت 12 كيلو في 4 أشهر مع الحفاظ على طاقتي. شكراً كابتن!',
      stars: 5,
      image: 'assets/images/clients/yasmin.jpg',
    },
  ];

  coachImage = 'assets/images/coach/coach-main.jpg';
  heroVideoSrc =
    'https://videos.pexels.com/video-files/4761785/4761785-sd_640_360_30fps.mp4';
  heroPoster = 'assets/images/coach/coach-main.jpg';

  activeTransformIndex = 0;

  constructor(private whatsapp: WhatsappService) {}

  ngOnInit(): void {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
    document.body.classList.add('dark-luxury');
    setTimeout(() => (this.loading = false), 2200);
    this.startTyping();
    setInterval(() => this.autoTestimonial(), 6000);
    setInterval(() => this.autoGallery(), 5000);
  }

  ngAfterViewInit(): void {
    this.initJqueryFaq();
    this.initScrollReveal();
    this.heroVideo?.nativeElement?.play().catch(() => {});
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    this.showBackToTop = scrollTop > 400;
    this.navScrolled = scrollTop > 50;
    this.checkCounters();
    this.updateParallax(scrollTop);
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('light-mode', !this.darkMode);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    document.body.classList.toggle('menu-open', this.mobileMenuOpen);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
    document.body.classList.remove('menu-open');
  }

  scrollTo(sectionId: string): void {
    this.closeMobileMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openWhatsApp(): void {
    this.whatsapp.openQuickChat();
  }

  submitBooking(): void {
    this.bookingError = '';
    const { name, age, weight, height, goal, trainingType, phone } =
      this.booking;
    if (!name?.trim() || !age || !weight || !goal?.trim() || !phone?.trim()) {
      this.bookingError = 'يرجى ملء جميع الحقول المطلوبة';
      return;
    }
    const msg = this.whatsapp.buildBookingMessage(this.booking);
    this.whatsapp.openWhatsApp(msg);
  }

  startPlan(planName: string): void {
    const msg = `السلام عليكم كابتن، أرغب في الاشتراك في ${planName}`;
    this.whatsapp.openWhatsApp(msg);
  }

  onSliderInput(value: number): void {
    this.sliderPosition = value;
  }

  setActiveTransform(index: number): void {
    this.activeTransformIndex = index;
    this.sliderPosition = 50;
  }

  get activeTransform(): Transformation {
    return this.transformations[this.activeTransformIndex];
  }

  prevGallery(): void {
    this.galleryIndex =
      (this.galleryIndex - 1 + this.galleryImages.length) %
      this.galleryImages.length;
  }

  nextGallery(): void {
    this.galleryIndex = (this.galleryIndex + 1) % this.galleryImages.length;
  }

  autoGallery(): void {
    this.nextGallery();
  }

  prevTestimonial(): void {
    this.testimonialIndex =
      (this.testimonialIndex - 1 + this.testimonials.length) %
      this.testimonials.length;
  }

  nextTestimonial(): void {
    this.testimonialIndex =
      (this.testimonialIndex + 1) % this.testimonials.length;
  }

  autoTestimonial(): void {
    this.nextTestimonial();
  }

  starsArray(n: number): number[] {
    return Array(n).fill(0);
  }

  private startTyping(): void {
    const tick = () => {
      const phrase = this.typingPhrases[this.typingPhraseIndex];
      if (!this.typingDeleting) {
        this.typingText = phrase.substring(0, this.typingIndex + 1);
        this.typingIndex++;
        if (this.typingIndex === phrase.length) {
          setTimeout(() => (this.typingDeleting = true), 2000);
        }
      } else {
        this.typingText = phrase.substring(0, this.typingIndex - 1);
        this.typingIndex--;
        if (this.typingIndex === 0) {
          this.typingDeleting = false;
          this.typingPhraseIndex =
            (this.typingPhraseIndex + 1) % this.typingPhrases.length;
        }
      }
      setTimeout(tick, this.typingDeleting ? 40 : 80);
    };
    tick();
  }

  private checkCounters(): void {
    if (this.countersAnimated) return;
    const el = document.getElementById('hero-counters');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      this.countersAnimated = true;
      this.animateCounter('counterClients', 500, 2000);
      this.animateCounter('counterYears', 5, 1500);
      this.animateCounter('counterResults', 100, 2200);
    }
  }

  private animateCounter(
    prop: 'counterClients' | 'counterYears' | 'counterResults',
    target: number,
    duration: number
  ): void {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      if (prop === 'counterClients') this.counterClients = value;
      else if (prop === 'counterYears') this.counterYears = value;
      else this.counterResults = value;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private updateParallax(scrollTop: number): void {
    const hero = document.querySelector('.hero-parallax');
    if (hero) {
      (hero as HTMLElement).style.transform = `translateY(${scrollTop * 0.35}px)`;
    }
  }

  private initJqueryFaq(): void {
    if (typeof $ === 'undefined') return;
    $('.faq-question').on('click', function (this: HTMLElement) {
      const item = $(this).closest('.faq-item');
      const wasActive = item.hasClass('active');
      $('.faq-item').removeClass('active');
      if (!wasActive) item.addClass('active');
    });
  }

  private initScrollReveal(): void {
    if (typeof $ === 'undefined') return;
    const reveal = () => {
      $('.reveal').each(function (this: HTMLElement) {
        const top = $(this).offset()?.top ?? 0;
        if (top < window.scrollY + window.innerHeight - 80) {
          $(this).addClass('revealed');
        }
      });
    };
    $(window).on('scroll', reveal);
    reveal();
  }
}
