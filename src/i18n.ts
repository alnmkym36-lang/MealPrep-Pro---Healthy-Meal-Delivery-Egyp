import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      brand: "MealPrep Pro",
      nav: {
        howItWorks: "How It Works",
        benefits: "Benefits",
        pricing: "Plans",
        menu: "Menu",
        faq: "FAQ",
        contact: "Contact Us"
      },
      hero: {
        title: "Healthy Meals, Delivered Daily to Your Door",
        subtitle: "The #1 Meal Prep Service in Egypt for Busy Professionals and Athletes.",
        bullet1: "Chef-prepared, fresh daily",
        bullet2: "Macro-calculated nutrition",
        bullet3: "Free delivery to home or office",
        ctaPrimary: "Subscribe Now",
        ctaSecondary: "Try First Week",
        ctaConsult: "Free Consultation",
        deliveryTime: "Delivered 7:00 AM - 9:00 AM",
        nextDelivery: "Next Delivery",
        tomorrow: "Tomorrow, 7:30 AM",
        onTrack: "On Track",
        weeklyMeals: "Weekly Meals"
      },
      howItWorks: {
        title: "How It Works",
        step1: { title: "Choose Your Plan", desc: "Select a package that fits your goals and lifestyle." },
        step2: { title: "Pick Your Meals", desc: "Choose from our rotating weekly menu of 20+ items." },
        step3: { title: "Daily Delivery", desc: "Fresh meals delivered every morning to your doorstep." }
      },
      benefits: {
        title: "Why Choose MealPrep Pro?",
        saveTime: "Save 10+ hours/week on cooking and shopping.",
        noPreservatives: "100% fresh ingredients, zero preservatives.",
        flexible: "Pause or cancel your subscription anytime without fees.",
        ecoFriendly: "Recyclable and eco-friendly packaging.",
        nutritionist: "Free consultation with a certified nutritionist.",
        variety: "Never get bored with our 20+ rotating weekly meals."
      },
      pricing: {
        title: "Choose Your Plan",
        perWeek: "/week",
        starter: {
          name: "Starter",
          desc: "Best for moderate weight loss",
          price: "899",
          features: ["3 meals/day", "5 days/week", "15 total meals", "1500-1800 kcal/day"]
        },
        pro: {
          name: "Pro",
          popular: "Most Popular",
          desc: "Best for muscle gain & athletes",
          price: "1,499",
          oldPrice: "1,699",
          features: ["3 meals + 2 snacks/day", "5 days/week", "25 total items", "1800-2200 kcal/day"]
        },
        elite: {
          name: "Elite",
          desc: "Full-week total convenience",
          price: "1,999",
          features: ["3 meals + 2 snacks/day", "7 days/week", "35 total items", "Customizable calories", "Priority delivery", "Premium ingredients"]
        },
        western: {
          name: "Western Special",
          desc: "Best of international healthy cuisine",
          price: "1,599",
          features: ["3 meals/day", "5 days/week", "Burgers, Pasta, Steak", "1800-2000 kcal/day", "Western style recipes"]
        },
        keto: {
          name: "Keto",
          desc: "High fat, low carb precision",
          price: "1,699",
          features: ["3 meals/day", "5 days/week", "70% Fat, 25% Protein", "Ketosis optimized", "No sugar added"]
        },
        vegan: {
          name: "Vegan",
          desc: "100% plant-based nutrition",
          price: "1,299",
          features: ["3 meals/day", "5 days/week", "Plant-powered protein", "Eco-conscious choice"]
        }
      },
      menu: {
        title: "Weekly Rotating Menu",
        filterAll: "All",
        filterKeto: "Keto",
        filterVegan: "Vegan",
        filterHighProtein: "High Protein",
        filterWestern: "Western",
        tags: {
          "high-protein": "High Protein",
          "keto": "Keto",
          "vegan": "Vegan",
          "vegan-friendly": "Vegan Friendly",
          "western": "Western"
        },
        orderNow: "Order This Meal",
        macros: {
          cal: "kcal",
          pro: "P",
          carb: "C",
          fat: "F"
        }
      },
      consultation: {
        title: "Book Your Free Nutrition Consultation",
        desc: "Our experts will help you choose the right plan for your body goals.",
        form: {
          name: "Full Name",
          phone: "Phone Number",
          city: "City",
          goal: "Your Goal",
          goalOptions: {
            lose: "Weight Loss",
            build: "Muscle Gain",
            healthy: "Healthy Lifestyle",
            keto: "Keto Diet",
            vegan: "Vegan Lifestyle"
          },
          delivery: "Preferred Delivery Location",
          deliveryOptions: {
            home: "Home",
            office: "Office"
          },
          plan: "Selected Plan",
          submit: "Book Now",
          success: "Thank you! We will contact you shortly.",
          whatsapp: "Continue on WhatsApp",
          email: "Send Email"
        }
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "When is the food delivered?",
        a1: "We deliver daily between 7:00 AM and 9:00 AM to ensure your meals are fresh for the day.",
        q2: "Can I pause my subscription?",
        a2: "Yes! You can pause or cancel anytime through our app or by contacting us 24 hours in advance.",
        q3: "Is the delivery free?",
        a3: "Yes, delivery is free for all subscription packages within our coverage areas in Egypt.",
        q4: "Do you have a money-back guarantee?",
        a4: "We offer a 7-day money-back guarantee if you're not satisfied with your first week."
      },
      footer: {
        rights: "All rights reserved.",
        tagline: "Healthy eating made simple for everyone in Egypt."
      },
      contact: {
        title: "Contact Us",
        hours: "Daily, 9 AM – 10 PM",
        call: "Call Us",
        whatsapp: "WhatsApp",
        email: "Email"
      }
    }
  },
  ar: {
    translation: {
      brand: "MealPrep Pro",
      nav: {
        howItWorks: "إزاي بنشتغل",
        benefits: "المميزات",
        pricing: "الباقات",
        menu: "المنيو",
        faq: "الأسئلة",
        contact: "تواصل معانا"
      },
      hero: {
        title: "أكل صحي، بيوصلك يومياً لحد باب البيت",
        subtitle: "الخدمة رقم 1 في مصر لتجهيز الوجبات الصحية للمحترفين والرياضيين.",
        bullet1: "تحضير شيفات، طازة يومياً",
        bullet2: "محسوب السعرات والماكروز",
        bullet3: "توصيل مجاني للبيت أو المكتب",
        ctaPrimary: "اشترك دلوقتي",
        ctaSecondary: "جرب أول أسبوع",
        ctaConsult: "استشارة مجانية",
        deliveryTime: "التوصيل من 7 ص لـ 9 ص",
        nextDelivery: "التوصيل القادم",
        tomorrow: "بكرة، 7:30 ص",
        onTrack: "في الطريق",
        weeklyMeals: "وجبة أسبوعياً"
      },
      howItWorks: {
        title: "إزاي بنشتغل؟",
        step1: { title: "اختار باقتك", desc: "اختار الباقة اللي تناسب أهدافك ونمط حياتك." },
        step2: { title: "حدد وجباتك", desc: "اختار من منيو أسبوعي متنوع فيه أكتر من 20 وجبة." },
        step3: { title: "توصيل يومي", desc: "وجبات طازة بتوصلك كل يوم الصبح لحد عندك." }
      },
      benefits: {
        title: "ليه تختار MealPrep Pro؟",
        saveTime: "وفر أكتر من 10 ساعات في الأسبوع من الطبخ والتسوق.",
        noPreservatives: "مكونات طازة 100%، بدون مواد حافظة.",
        flexible: "تقدر توقف أو تلغي اشتراكك في أي وقت بدون رسوم.",
        ecoFriendly: "تغليف صديق للبيئة وقابل لإعادة التدوير.",
        nutritionist: "استشارة مجانية مع خبير تغذية معتمد.",
        variety: "مش هتزهق أبداً مع منيو أسبوعي فيه أكتر من 20 وجبة."
      },
      pricing: {
        title: "اختار الباقة المناسبة ليك",
        perWeek: "/أسبوع",
        starter: {
          name: "المبتدئ (Starter)",
          desc: "مثالي لإنقاص الوزن البسيط",
          price: "899",
          features: ["3 وجبات/يوم", "5 أيام/أسبوع", "15 وجبة إجمالاً", "1500-1800 سعر/يوم"]
        },
        pro: {
          name: "المحترف (Pro)",
          popular: "الأكثر طلباً",
          desc: "مثالي لبناء العضلات والرياضيين",
          price: "1,499",
          oldPrice: "1,699",
          features: ["3 وجبات + 2 سناك/يوم", "5 أيام/أسبوع", "25 صنف إجمالاً", "1800-2200 سعر/يوم"]
        },
        elite: {
          name: "النخبة (Elite)",
          desc: "راحة تامة طول الأسبوع",
          price: "1,999",
          features: ["3 وجبات + 2 سناك/يوم", "7 أيام/أسبوع", "35 صنف إجمالاً", "سعرات قابلة للتعديل", "توصيل أولوية", "مكونات فاخرة"]
        },
        western: {
          name: "الباقة الغربية (Western)",
          desc: "أفضل الأكلات العالمية الصحية",
          price: "1,599",
          features: ["3 وجبات/يوم", "5 أيام/أسبوع", "برجر، مكرونة، ستيك", "1800-2000 سعر/يوم", "وصفات على الطريقة الغربية"]
        },
        keto: {
          name: "كيتو (Keto)",
          desc: "دقة عالية في الدهون والكارب",
          price: "1,699",
          features: ["3 وجبات/يوم", "5 أيام/أسبوع", "70% دهون، 25% بروتين", "مثالي لحالة الكيتوزيس", "بدون سكر مضاف"]
        },
        vegan: {
          name: "نباتي (Vegan)",
          desc: "تغذية نباتية 100%",
          price: "1,299",
          features: ["3 وجبات/يوم", "5 أيام/أسبوع", "بروتين نباتي قوي", "اختيار صديق للبيئة"]
        }
      },
      menu: {
        title: "المنيو الأسبوعي المتغير",
        filterAll: "الكل",
        filterKeto: "كيتو",
        filterVegan: "نباتي",
        filterHighProtein: "بروتين عالي",
        filterWestern: "أكل غربي",
        tags: {
          "high-protein": "بروتين عالي",
          "keto": "كيتو",
          "vegan": "نباتي",
          "vegan-friendly": "مناسب للنباتيين",
          "western": "أكل غربي"
        },
        orderNow: "اطلب الوجبة دي",
        macros: {
          cal: "سعر",
          pro: "بروتين",
          carb: "كارب",
          fat: "دهون"
        }
      },
      consultation: {
        title: "احجز استشارتك المجانية دلوقتي",
        desc: "خبراء التغذية عندنا هيساعدوك تختار الباقة الصح لهدفك.",
        form: {
          name: "الاسم بالكامل",
          phone: "رقم الموبايل",
          city: "المدينة",
          goal: "هدفك",
          goalOptions: {
            lose: "تخسيس",
            build: "بناء عضلات",
            healthy: "نمط حياة صحي",
            keto: "دايت كيتو",
            vegan: "نظام نباتي"
          },
          delivery: "مكان التوصيل المفضل",
          deliveryOptions: {
            home: "البيت",
            office: "المكتب"
          },
          plan: "الباقة المختارة",
          submit: "احجز دلوقتي",
          success: "شكراً ليك! هنتواصل معاك في أقرب وقت.",
          whatsapp: "كمل على واتساب",
          email: "ابعت إيميل"
        }
      },
      faq: {
        title: "الأسئلة الشائعة",
        q1: "الأكل بيوصل إمتى؟",
        a1: "بنوزع الوجبات يومياً بين الساعة 7 و 9 الصبح عشان نضمن إن أكلك يكون طازة طول اليوم.",
        q2: "ينفع أوقف اشتراكي مؤقتاً؟",
        a2: "أكيد! تقدر توقف أو تلغي في أي وقت من خلال التطبيق أو تكلمنا قبلها بـ 24 ساعة.",
        q3: "هل التوصيل مجاني؟",
        a3: "أيوه، التوصيل مجاني لكل باقات الاشتراك في المناطق اللي بنغطيها في مصر.",
        q4: "هل فيه ضمان استرجاع فلوس؟",
        a4: "بنقدم ضمان استرجاع فلوس لمدة 7 أيام لو مكنتش راضي عن أول أسبوع ليك معانا."
      },
      footer: {
        rights: "جميع الحقوق محفوظة.",
        tagline: "الأكل الصحي بقى أسهل لكل الناس في مصر."
      },
      contact: {
        title: "تواصل معانا",
        hours: "يوميًا من 9 ص لـ 10 م",
        call: "كلمنا",
        whatsapp: "واتساب",
        email: "إيميل"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
