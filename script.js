const translations = {
  en: {
    meta: {
      title: "KINOVA CLUB | Premium Fitness Memberships"
    },
    brand: {
      name: "KINOVA CLUB",
      mark: "KV",
      tagline: "Urban kinetic training"
    },
    nav: {
      home: "Home",
      membership: "Membership",
      programs: "Programs",
      coaches: "Coaches",
      testimonials: "Testimonials",
      contact: "Contact",
      cta: "Join Now",
      language: "AR"
    },
    hero: {
      eyebrow: "Premium fitness membership",
      headline: "Build the body that moves like ambition.",
      copy:
        "A members-only training club where elite coaching, data-led programming, and electric group energy turn discipline into visible progress.",
      primary: "Start Your Membership",
      secondary: "Explore Programs",
      imageAlt: "Male athletes training in a dramatic urban gym with neon light bars",
      badge: "Open today until 11 PM",
      floatingOne: "Personal plan in 48h",
      floatingTwo: "Coach-led every session",
      stats: [
        { value: "4.8K", label: "active members" },
        { value: "32", label: "expert coaches" },
        { value: "86", label: "weekly classes" }
      ]
    },
    partners: {
      label: "Built with the KINOVA performance ecosystem",
      names: ["PulseLab", "ForgeFuel", "Recoveria", "TrackHaus", "VoltWear", "CoreIQ"]
    },
    benefits: {
      eyebrow: "Why choose us",
      title: "Everything is designed to keep your momentum alive.",
      copy:
        "We combine high-touch coaching with sharp systems, so every workout knows where you started and where you are going.",
      items: [
        {
          title: "Elite coaching",
          copy: "Certified strength, boxing, mobility, and conditioning specialists guide your sessions."
        },
        {
          title: "Personalized plans",
          copy: "Your goal, schedule, recovery, and training history shape a plan that actually fits."
        },
        {
          title: "Nutrition guidance",
          copy: "Simple premium nutrition targets, habit coaching, and meal direction without overwhelm."
        },
        {
          title: "Progress tracking",
          copy: "Monthly scans, performance markers, and coach check-ins make progress visible."
        },
        {
          title: "Recovery zone",
          copy: "Mobility blocks, breathwork, compression tools, and quiet reset spaces keep you fresh."
        },
        {
          title: "Club community",
          copy: "Small-group energy, private challenges, and events that make consistency social."
        }
      ]
    },
    programs: {
      eyebrow: "Programs",
      title: "Choose your edge, then sharpen it with coaches.",
      copy:
        "From precise one-to-one strength work to high-voltage group sessions, every program is built with a measurable outcome.",
      labels: {
        duration: "Duration",
        calories: "Calories",
        coach: "Coach",
        level: "Level",
        equipment: "Gear",
        bestFor: "Best for"
      },
      items: [
        {
          title: "Personal Training",
          detail: "1:1 coaching, strength audits, weekly programming.",
          intensity: "Precision",
          facts: ["55 min", "420 kcal", "Senior PT", "All levels", "Rack + sled", "Fast structure"]
        },
        {
          title: "Strength Training",
          detail: "Progressive lifts, athletic power, resilient joints.",
          intensity: "Heavy",
          facts: ["60 min", "520 kcal", "Strength coach", "Intermediate", "Barbell", "Muscle gain"]
        },
        {
          title: "HIIT",
          detail: "Short, sharp conditioning with performance pacing.",
          intensity: "Explosive",
          facts: ["38 min", "650 kcal", "Conditioning", "All levels", "Rower + bells", "Fat loss"]
        },
        {
          title: "Boxing",
          detail: "Technique, footwork, bag rounds, and conditioning.",
          intensity: "Focused",
          facts: ["45 min", "580 kcal", "Fight coach", "Beginner+", "Wraps + bag", "Power rhythm"]
        },
        {
          title: "Mobility & Recovery",
          detail: "Restore range, reduce stiffness, improve output.",
          intensity: "Reset",
          facts: ["40 min", "180 kcal", "Mobility lead", "All levels", "Bands + rollers", "Pain-free range"]
        },
        {
          title: "Online Coaching",
          detail: "Remote programming, video reviews, weekly feedback.",
          intensity: "Anywhere",
          facts: ["Weekly", "Custom", "Remote coach", "All levels", "Your setup", "Travel weeks"]
        }
      ]
    },
    process: {
      eyebrow: "How it works",
      title: "A clear path from first goal to measurable progress.",
      imageAlt: "Coach reviewing a training plan beside athletes in the studio",
      steps: [
        { title: "Choose your goal", copy: "We map your training history, schedule, body metrics, and target outcome." },
        { title: "Get your plan", copy: "Your coach builds a weekly training, recovery, and nutrition rhythm." },
        { title: "Train with coaches", copy: "Show up for guided sessions that adjust to your energy and technique." },
        { title: "Track progress", copy: "Review metrics, celebrate wins, and sharpen the next training phase." }
      ]
    },
    coaches: {
      eyebrow: "Coaches",
      title: "Editorial-level expertise with real floor presence.",
      imageAlt: "Three premium fitness coaches inside a dramatic urban gym",
      items: [
        { name: "Marcus Stone", role: "Strength Architect", years: "11 years of experience", note: "Powerlifting, hypertrophy, and advanced strength blocks." },
        { name: "Omar Vale", role: "Boxing Conditioning Lead", years: "9 years of experience", note: "Footwork, fight conditioning, and metabolic pacing." },
        { name: "Leo Cross", role: "Mobility & Recovery Coach", years: "8 years of experience", note: "Joint resilience, return-to-training, breath-led recovery." }
      ]
    },
    pricing: {
      eyebrow: "Membership",
      title: "Pick the level that matches your ambition.",
      monthly: "Monthly",
      yearly: "Yearly",
      save: "Save 18%",
      recommended: "Recommended",
      perMonth: "/ month",
      perYear: "/ month, billed yearly",
      plans: [
        {
          name: "Starter",
          monthly: "$89",
          yearly: "$73",
          copy: "For building routine with premium access.",
          features: ["Gym floor access", "4 classes monthly", "Progress dashboard", "Member events"],
          cta: "Choose Starter"
        },
        {
          name: "Performance",
          monthly: "$169",
          yearly: "$139",
          copy: "For guided training and faster progress.",
          features: ["Unlimited classes", "Monthly coach review", "Nutrition targets", "Recovery zone access"],
          cta: "Choose Performance",
          featured: true
        },
        {
          name: "Elite",
          monthly: "$289",
          yearly: "$237",
          copy: "For high-touch coaching and accountability.",
          features: ["Weekly 1:1 PT session", "Full body composition scan", "Custom training block", "Priority booking"],
          cta: "Choose Elite"
        }
      ]
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "Real transformations, measured in more than mirrors.",
      imageAlt: "Athletes training under dramatic lights in the KINOVA studio",
      items: [
        { name: "Nadia F.", result: "Lost 14 kg", quote: "KINOVA gave me structure without making training feel cold. I finally trust my routine." },
        { name: "Adam R.", result: "Deadlift +55 kg", quote: "The coaching is detailed and calm. Every week had a point, and the numbers followed." },
        { name: "Salma K.", result: "Back pain gone", quote: "Mobility and strength were woven together. I feel athletic again, not just lighter." },
        { name: "Youssef M.", result: "12-week reset", quote: "The club energy is serious, but never intimidating. It made consistency feel natural." }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Membership questions, answered clearly.",
      items: [
        { q: "Can I try the club before joining?", a: "Yes. Book a guided trial session with a coach so we can understand your goals and recommend the right plan." },
        { q: "Can I cancel my membership?", a: "Monthly memberships can be cancelled with 14 days notice. Yearly plans can be paused for travel or medical reasons." },
        { q: "Is personal training included?", a: "The Elite plan includes weekly personal training. Starter and Performance members can add PT packs anytime." },
        { q: "Do you provide nutrition plans?", a: "Performance and Elite memberships include nutrition targets and habit guidance. Full meal planning is available as an add-on." },
        { q: "Are classes beginner friendly?", a: "Yes. Coaches scale every session by experience, movement quality, and current capacity." }
      ]
    },
    finalCta: {
      eyebrow: "Start this week",
      title: "Your strongest phase needs a room that expects it.",
      copy:
        "Send your email and we will match you with a coach, a membership tier, and your first training slot.",
      placeholder: "Email address",
      button: "Request Invite"
    },
    footer: {
      hoursTitle: "Opening hours",
      hours: ["Mon - Fri: 5:30 AM - 11:00 PM", "Sat - Sun: 7:00 AM - 9:00 PM"],
      contactTitle: "Contact",
      contact: ["bilal7haider7@gmail.com", "(+20) 114 232 1320", "Cairo, Egypt"],
      socialTitle: "Social",
      socials: ["Instagram", "TikTok", "YouTube", "X"],
      copyright: "2026 KINOVA CLUB. All rights reserved."
    }
  },
  ar: {
    meta: {
      title: "كينوفا كلوب | عضويات لياقة فاخرة"
    },
    brand: {
      name: "كينوفا كلوب",
      mark: "KV",
      tagline: "تدريب حضري بطاقة عالية"
    },
    nav: {
      home: "الرئيسية",
      membership: "العضويات",
      programs: "البرامج",
      coaches: "المدربون",
      testimonials: "النتائج",
      contact: "تواصل",
      cta: "انضم الآن",
      language: "EN"
    },
    hero: {
      eyebrow: "عضوية لياقة فاخرة",
      headline: "ابن جسدا يتحرك بقوة طموحك.",
      copy:
        "ناد تدريبي حصري يجمع بين مدربين نخبة، برامج مبنية على البيانات، وطاقة جماعية تشعل الالتزام وتحوله إلى تقدم واضح.",
      primary: "ابدأ عضويتك",
      secondary: "استكشف البرامج",
      imageAlt: "رياضيون يتدربون داخل صالة حضرية بإضاءة درامية",
      badge: "مفتوح اليوم حتى 11 مساء",
      floatingOne: "خطة شخصية خلال 48 ساعة",
      floatingTwo: "جلسات بقيادة المدربين",
      stats: [
        { value: "4.8K", label: "عضو نشط" },
        { value: "32", label: "مدرب خبير" },
        { value: "86", label: "حصة أسبوعية" }
      ]
    },
    partners: {
      label: "منظومة أداء متكاملة حول تجربة كينوفا",
      names: ["PulseLab", "ForgeFuel", "Recoveria", "TrackHaus", "VoltWear", "CoreIQ"]
    },
    benefits: {
      eyebrow: "لماذا نحن",
      title: "كل تفصيلة مصممة لتبقي زخمك حيا.",
      copy:
        "نمزج التدريب الشخصي الراقي بأنظمة واضحة، ليعرف كل تمرين من أين بدأت وإلى أين تتقدم.",
      items: [
        {
          title: "تدريب نخبة",
          copy: "مختصون في القوة والملاكمة والحركة واللياقة يقودون جلساتك بثقة ودقة."
        },
        {
          title: "خطط شخصية",
          copy: "هدفك وجدولك واستشفاؤك وتاريخك الرياضي تتحول إلى خطة تناسب حياتك فعلا."
        },
        {
          title: "إرشاد غذائي",
          copy: "أهداف غذائية واضحة وعادات عملية وتوجيه يومي راق دون تعقيد."
        },
        {
          title: "تتبع التقدم",
          copy: "قياسات شهرية ومؤشرات أداء ومراجعات مع المدرب تجعل التطور ملموسا."
        },
        {
          title: "منطقة استشفاء",
          copy: "حركة تنشيطية وتمارين تنفس وأدوات ضغط ومساحات هادئة لتعود أقوى."
        },
        {
          title: "مجتمع النادي",
          copy: "طاقة مجموعات صغيرة وتحديات خاصة وفعاليات تجعل الالتزام تجربة اجتماعية."
        }
      ]
    },
    programs: {
      eyebrow: "البرامج",
      title: "اختر ميزتك، ودع المدربين يصقلونها.",
      copy:
        "من تدريب فردي دقيق إلى حصص جماعية عالية الطاقة، كل برنامج مبني حول نتيجة قابلة للقياس.",
      labels: {
        duration: "المدة",
        calories: "السعرات",
        coach: "المدرب",
        level: "المستوى",
        equipment: "الأدوات",
        bestFor: "الأفضل لـ"
      },
      items: [
        {
          title: "تدريب شخصي",
          detail: "إشراف فردي، تقييم قوة، وبرمجة أسبوعية.",
          intensity: "دقة",
          facts: ["55 دقيقة", "420 سعرة", "مدرب أول", "كل المستويات", "راك + زلاجة", "بناء نظام"]
        },
        {
          title: "تدريب القوة",
          detail: "تدرج في الأوزان، قوة رياضية، ومفاصل أكثر صلابة.",
          intensity: "ثقيل",
          facts: ["60 دقيقة", "520 سعرة", "مدرب قوة", "متوسط", "بار حديد", "زيادة عضلية"]
        },
        {
          title: "HIIT",
          detail: "لياقة قصيرة وحادة بإيقاع أداء محسوب.",
          intensity: "انفجار",
          facts: ["38 دقيقة", "650 سعرة", "مدرب لياقة", "كل المستويات", "روور + كتل", "حرق دهون"]
        },
        {
          title: "ملاكمة",
          detail: "تقنية، حركة قدم، جولات أكياس، ولياقة قتالية.",
          intensity: "تركيز",
          facts: ["45 دقيقة", "580 سعرة", "مدرب قتال", "مبتدئ+", "لفافات + كيس", "إيقاع قوي"]
        },
        {
          title: "الحركة والاستشفاء",
          detail: "استعادة المدى الحركي وتقليل التيبس ورفع الأداء.",
          intensity: "إعادة ضبط",
          facts: ["40 دقيقة", "180 سعرة", "مختص حركة", "كل المستويات", "أشرطة + رولر", "مدى بلا ألم"]
        },
        {
          title: "تدريب أونلاين",
          detail: "برامج عن بعد، مراجعة فيديو، ومتابعة أسبوعية.",
          intensity: "من أي مكان",
          facts: ["أسبوعي", "مخصص", "مدرب عن بعد", "كل المستويات", "أدواتك", "أسابيع السفر"]
        }
      ]
    },
    process: {
      eyebrow: "كيف نعمل",
      title: "مسار واضح من الهدف الأول إلى تقدم قابل للقياس.",
      imageAlt: "مدرب يراجع خطة تدريب بجانب رياضيين رجال داخل النادي",
      steps: [
        { title: "حدد هدفك", copy: "نقرأ تاريخك التدريبي وجدولك وقياساتك والنتيجة التي تريدها." },
        { title: "احصل على خطتك", copy: "يبني المدرب إيقاعك الأسبوعي في التدريب والاستشفاء والغذاء." },
        { title: "تدرب مع المدربين", copy: "احضر جلسات موجهة تتكيف مع طاقتك وتقنيتك في كل مرة." },
        { title: "تابع تقدمك", copy: "راجع المؤشرات واحتفل بالنتائج وادخل مرحلة تدريب أكثر ذكاء." }
      ]
    },
    coaches: {
      eyebrow: "المدربون",
      title: "خبرة راقية بحضور حقيقي على أرض التدريب.",
      imageAlt: "ثلاثة مدربين رجال داخل صالة تدريب حضرية بإضاءة درامية",
      items: [
        { name: "ماركوس ستون", role: "مهندس القوة", years: "11 سنة من الخبرة", note: "باورليفتنغ، تضخيم عضلي، وبرامج قوة متقدمة." },
        { name: "عمر فيل", role: "قائد الملاكمة واللياقة", years: "9 سنوات من الخبرة", note: "حركة قدم، لياقة قتالية، وتنظيم جهد ذكي." },
        { name: "ليو كروس", role: "مدرب حركة واستشفاء", years: "8 سنوات من الخبرة", note: "مرونة المفاصل، العودة للتدريب، واستشفاء بالتنفس." }
      ]
    },
    pricing: {
      eyebrow: "العضويات",
      title: "اختر المستوى الذي يليق بطموحك.",
      monthly: "شهري",
      yearly: "سنوي",
      save: "وفر 18%",
      recommended: "الأكثر اختيارا",
      perMonth: "/ شهريا",
      perYear: "/ شهريا، يدفع سنويا",
      plans: [
        {
          name: "Starter",
          monthly: "$89",
          yearly: "$73",
          copy: "لبناء روتين ثابت مع دخول فاخر.",
          features: ["دخول صالة التدريب", "4 حصص شهريا", "لوحة متابعة التقدم", "فعاليات الأعضاء"],
          cta: "اختر Starter"
        },
        {
          name: "Performance",
          monthly: "$169",
          yearly: "$139",
          copy: "لتدريب موجه ونتائج أسرع.",
          features: ["حصص غير محدودة", "مراجعة شهرية مع المدرب", "أهداف غذائية", "دخول منطقة الاستشفاء"],
          cta: "اختر Performance",
          featured: true
        },
        {
          name: "Elite",
          monthly: "$289",
          yearly: "$237",
          copy: "لإشراف عال ومتابعة دقيقة.",
          features: ["جلسة تدريب شخصي أسبوعية", "قياس تركيب الجسم", "خطة تدريب مخصصة", "حجز بأولوية"],
          cta: "اختر Elite"
        }
      ]
    },
    testimonials: {
      eyebrow: "النتائج",
      title: "تحولات حقيقية لا تقاس بالمرآة فقط.",
      imageAlt: "رياضيون رجال يتدربون تحت إضاءة درامية داخل كينوفا",
      items: [
        { name: "نادية ف.", result: "خسرت 14 كجم", quote: "كينوفا أعطاني نظاما واضحا دون أن يصبح التدريب باردا. أخيرا أثق بروتيني." },
        { name: "آدم ر.", result: "زيادة 55 كجم في الديدلفت", quote: "التدريب دقيق وهادئ. كل أسبوع كان له هدف، والأرقام لحقت به." },
        { name: "سلمى ك.", result: "اختفى ألم الظهر", quote: "جمعوا الحركة والقوة بطريقة ذكية. أشعر أنني رياضية من جديد." },
        { name: "يوسف م.", result: "إعادة ضبط خلال 12 أسبوعا", quote: "طاقة النادي جدية لكنها غير مخيفة. جعلت الالتزام أمرا طبيعيا." }
      ]
    },
    faq: {
      eyebrow: "الأسئلة",
      title: "إجابات واضحة حول العضوية.",
      items: [
        { q: "هل يمكنني تجربة النادي قبل الاشتراك؟", a: "نعم. احجز جلسة تجريبية موجهة مع مدرب لنعرف هدفك ونقترح العضوية الأنسب." },
        { q: "هل أستطيع إلغاء العضوية؟", a: "يمكن إلغاء العضويات الشهرية بإشعار قبل 14 يوما. ويمكن إيقاف السنوية مؤقتا للسفر أو الظروف الطبية." },
        { q: "هل التدريب الشخصي مشمول؟", a: "عضوية Elite تشمل جلسة تدريب شخصي أسبوعية. ويمكن لأعضاء Starter وPerformance إضافة باقات تدريب شخصي." },
        { q: "هل تقدمون خططا غذائية؟", a: "تشمل عضويتا Performance وElite أهدافا غذائية وإرشاد عادات. التخطيط الغذائي الكامل متاح كإضافة." },
        { q: "هل الحصص مناسبة للمبتدئين؟", a: "نعم. يضبط المدربون كل جلسة حسب الخبرة وجودة الحركة والطاقة الحالية." }
      ]
    },
    finalCta: {
      eyebrow: "ابدأ هذا الأسبوع",
      title: "أقوى نسخة منك تحتاج مساحة تتوقع ظهورها.",
      copy:
        "أرسل بريدك وسنطابقك مع مدرب ومستوى عضوية وموعد تدريبك الأول.",
      placeholder: "البريد الإلكتروني",
      button: "اطلب دعوة"
    },
    footer: {
      hoursTitle: "ساعات العمل",
      hours: ["الإثنين - الجمعة: 5:30 صباحا - 11:00 مساء", "السبت - الأحد: 7:00 صباحا - 9:00 مساء"],
      contactTitle: "تواصل",
      contact: ["bilal7haider7@gmail.com", "(+20) 114 232 1320", "Cairo, Egypt"],
      socialTitle: "الشبكات",
      socials: ["Instagram", "TikTok", "YouTube", "X"],
      copyright: "2026 كينوفا كلوب. جميع الحقوق محفوظة."
    }
  }
};

let activeLang = "en";
let billingMode = "monthly";
let selectedProgram = 0;

const app = document.querySelector("#app");

const icon = (name) => {
  const icons = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
  };
  return icons[name] || icons.spark;
};

const navItems = (t) => [
  ["home", t.nav.home],
  ["membership", t.nav.membership],
  ["programs", t.nav.programs],
  ["coaches", t.nav.coaches],
  ["testimonials", t.nav.testimonials],
  ["contact", t.nav.contact]
];

const sectionHeader = (eyebrow, title, copy = "") => `
  <div class="section-head reveal">
    <span class="eyebrow">${eyebrow}</span>
    <h2>${title}</h2>
    ${copy ? `<p>${copy}</p>` : ""}
  </div>
`;

const renderNavbar = (t) => `
  <header class="site-header">
    <a class="brand" href="#home" aria-label="${t.brand.name}">
      <span class="brand-mark">${t.brand.mark}</span>
      <span>
        <strong>${t.brand.name}</strong>
        <small>${t.brand.tagline}</small>
      </span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      ${navItems(t)
        .map(([id, label]) => `<a href="#${id}">${label}</a>`)
        .join("")}
    </nav>
    <div class="nav-actions">
      <button class="language-toggle" type="button" data-action="language" aria-label="${t.nav.language}">
        <span>EN</span><b></b><span>AR</span>
      </button>
      <a class="button magnetic button-small button-accent" href="#membership">${t.nav.cta}${icon("arrow")}</a>
    </div>
  </header>
`;

const renderHero = (t) => `
  <section class="hero section-shell" id="home">
    <div class="hero-copy">
      <span class="eyebrow load-in">${t.hero.eyebrow}</span>
      <h1 class="load-in delay-1">${t.hero.headline}</h1>
      <p class="hero-text load-in delay-2">${t.hero.copy}</p>
      <div class="hero-actions load-in delay-3">
        <a class="button magnetic button-primary" href="#membership">${t.hero.primary}${icon("arrow")}</a>
        <a class="button magnetic button-ghost" href="#programs">${t.hero.secondary}</a>
      </div>
      <div class="hero-stats load-in delay-4">
        ${t.hero.stats
          .map(
            (stat, index) => `
              <div class="stat-card reveal" style="--i:${index}" data-stat-value="${stat.value}">
                <strong class="count-up">${stat.value}</strong>
                <span>${stat.label}</span>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="hero-visual load-in delay-2">
      <div class="diagonal-frame">
        <img src="assets/kinova-hero.png" alt="${t.hero.imageAlt}" />
      </div>
      <div class="kinetic-badge badge-top">${icon("pulse")}<span>${t.hero.floatingOne}</span></div>
      <div class="kinetic-badge badge-bottom">${icon("spark")}<span>${t.hero.floatingTwo}</span></div>
      <div class="open-badge">${t.hero.badge}</div>
    </div>
  </section>
`;

const renderPartners = (t) => `
  <section class="partners section-shell reveal" aria-label="${t.partners.label}">
    <p>${t.partners.label}</p>
    <div class="partner-track">
      ${t.partners.names.map((name, index) => `<span style="--i:${index}">${name}</span>`).join("")}
    </div>
  </section>
`;

const renderBenefits = (t) => `
  <section class="section-shell split-section" id="benefits">
    ${sectionHeader(t.benefits.eyebrow, t.benefits.title, t.benefits.copy)}
    <div class="benefit-grid">
      ${t.benefits.items
        .map(
          (item, index) => `
            <article class="benefit-card reveal" style="--i:${index}">
              <span>${String(index + 1).padStart(2, "0")}</span>
              <h3>${item.title}</h3>
              <p>${item.copy}</p>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderPrograms = (t) => `
  <section class="section-shell programs" id="programs">
    ${sectionHeader(t.programs.eyebrow, t.programs.title, t.programs.copy)}
    <div class="program-grid">
      ${t.programs.items
        .map(
          (item, index) => `
            <article class="program-tile reveal program-${index + 1} ${selectedProgram === index ? "is-active" : ""}"
              style="--i:${index}"
              role="button"
              tabindex="0"
              aria-pressed="${selectedProgram === index}"
              data-action="program"
              data-index="${index}">
              <div>
                <span class="program-intensity">${item.intensity}</span>
                <h3>${item.title}</h3>
              </div>
              <p>${item.detail}</p>
              <div class="program-meter" aria-hidden="true"><i></i></div>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="program-detail-dock reveal" style="--i:6">
      ${(t.programs.items[selectedProgram]?.facts || [])
        .map((fact, index) => {
          const labels = [
            t.programs.labels.duration,
            t.programs.labels.calories,
            t.programs.labels.coach,
            t.programs.labels.level,
            t.programs.labels.equipment,
            t.programs.labels.bestFor
          ];
          return `
            <div class="program-mini-card" style="--i:${index}">
              <small>${labels[index]}</small>
              <strong>${fact}</strong>
            </div>
          `;
        })
        .join("")}
    </div>
  </section>
`;

const renderProcess = (t) => `
  <section class="section-shell process">
    <div class="section-with-media">
      ${sectionHeader(t.process.eyebrow, t.process.title)}
      <div class="section-media process-media reveal" style="--i:1">
        <img src="assets/kinova-hero.png" alt="${t.process.imageAlt}" />
        <span>${icon("pulse")} 04 / kinetic path</span>
      </div>
    </div>
    <div class="timeline">
      ${t.process.steps
        .map(
          (step, index) => `
            <article class="timeline-step reveal" style="--i:${index}">
              <span>${String(index + 1).padStart(2, "0")}</span>
              <h3>${step.title}</h3>
              <p>${step.copy}</p>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderCoaches = (t) => `
  <section class="section-shell coaches" id="coaches">
    <div class="section-with-media">
      ${sectionHeader(t.coaches.eyebrow, t.coaches.title)}
      <div class="section-media coaches-media reveal" style="--i:1">
        <img src="assets/kinova-coaches.png" alt="${t.coaches.imageAlt}" />
        <span>${icon("spark")} floor leadership</span>
      </div>
    </div>
    <div class="coach-grid">
      ${t.coaches.items
        .map(
          (coach, index) => `
            <article class="coach-card reveal" style="--i:${index}">
              <div class="coach-portrait portrait-${index + 1}">
                <img src="assets/coach-${index + 1}.png" alt="${coach.name}" />
              </div>
              <div class="coach-meta">
                <span>${coach.years}</span>
                <h3>${coach.name}</h3>
                <strong>${coach.role}</strong>
                <p>${coach.note}</p>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderPricing = (t) => `
  <section class="section-shell pricing" id="membership">
    <div class="pricing-head reveal">
      <div>
        <span class="eyebrow">${t.pricing.eyebrow}</span>
        <h2>${t.pricing.title}</h2>
      </div>
      <div class="billing-toggle" role="group" aria-label="${t.pricing.eyebrow}">
        <button type="button" data-action="billing" data-mode="monthly" class="${billingMode === "monthly" ? "active" : ""}">
          ${t.pricing.monthly}
        </button>
        <button type="button" data-action="billing" data-mode="yearly" class="${billingMode === "yearly" ? "active" : ""}">
          ${t.pricing.yearly} <span>${t.pricing.save}</span>
        </button>
      </div>
    </div>
    <div class="price-grid">
      ${t.pricing.plans
        .map((plan, index) => {
          const price = billingMode === "monthly" ? plan.monthly : plan.yearly;
          const cadence = billingMode === "monthly" ? t.pricing.perMonth : t.pricing.perYear;
          return `
            <article class="price-card reveal ${plan.featured ? "featured" : ""}" style="--i:${index}">
              ${plan.featured ? `<span class="recommend">${t.pricing.recommended}</span>` : ""}
              <h3>${plan.name}</h3>
              <p>${plan.copy}</p>
              <div class="price"><strong>${price}</strong><span>${cadence}</span></div>
              <ul>
                ${plan.features.map((feature) => `<li>${icon("check")}<span>${feature}</span></li>`).join("")}
              </ul>
              <a class="button magnetic ${plan.featured ? "button-primary" : "button-ghost"}" href="#contact">
                ${plan.cta}${icon("arrow")}
              </a>
            </article>
          `;
        })
        .join("")}
    </div>
  </section>
`;

const renderTestimonials = (t) => `
  <section class="section-shell testimonials" id="testimonials">
    <div class="section-with-media">
      ${sectionHeader(t.testimonials.eyebrow, t.testimonials.title)}
      <div class="section-media testimonials-media reveal" style="--i:1">
        <img src="assets/kinova-hero.png" alt="${t.testimonials.imageAlt}" />
        <span>${icon("spark")} measured momentum</span>
      </div>
    </div>
    <div class="testimonial-rail">
      ${t.testimonials.items
        .map(
          (item, index) => `
            <article class="testimonial-card reveal" style="--i:${index}">
              <span>${item.result}</span>
              <p>"${item.quote}"</p>
              <strong>${item.name}</strong>
            </article>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderFaq = (t) => `
  <section class="section-shell faq">
    ${sectionHeader(t.faq.eyebrow, t.faq.title)}
    <div class="faq-list">
      ${t.faq.items
        .map(
          (item, index) => `
            <details class="faq-item reveal" style="--i:${index}" ${index === 0 ? "open" : ""}>
              <summary><span>${item.q}</span>${icon("plus")}</summary>
              <p>${item.a}</p>
            </details>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderFinalCta = (t) => `
  <section class="section-shell final-cta reveal" id="contact">
    <div>
      <span class="eyebrow">${t.finalCta.eyebrow}</span>
      <h2>${t.finalCta.title}</h2>
      <p>${t.finalCta.copy}</p>
    </div>
    <form class="invite-form" aria-label="${t.finalCta.button}">
      <input type="email" placeholder="${t.finalCta.placeholder}" aria-label="${t.finalCta.placeholder}" required />
      <button class="button magnetic button-dark" type="submit">${t.finalCta.button}${icon("arrow")}</button>
    </form>
  </section>
`;

const renderFooter = (t) => `
  <footer class="site-footer">
    <div class="footer-brand">
      <a class="brand" href="#home" aria-label="${t.brand.name}">
        <span class="brand-mark">${t.brand.mark}</span>
        <span>
          <strong>${t.brand.name}</strong>
          <small>${t.brand.tagline}</small>
        </span>
      </a>
      <p>${t.footer.copyright}</p>
    </div>
    <div>
      <h3>${t.footer.hoursTitle}</h3>
      ${t.footer.hours.map((item) => `<p>${item}</p>`).join("")}
    </div>
    <div>
      <h3>${t.footer.contactTitle}</h3>
      ${t.footer.contact.map((item) => `<p>${item}</p>`).join("")}
    </div>
    <div>
      <h3>${t.footer.socialTitle}</h3>
      <div class="social-links">
        ${t.footer.socials.map((item) => `<a href="#contact" aria-label="${item}">${item[0]}</a>`).join("")}
      </div>
    </div>
  </footer>
`;

const observeReveals = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.matches(".stat-card")) {
            animateStatCounter(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
};

app.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action]");
  if (!control) return;

  if (control.dataset.action === "language") {
    const currentHash = window.location.hash;
    document.documentElement.classList.add("is-lang-switching");
    activeLang = activeLang === "en" ? "ar" : "en";
    render();
    if (currentHash) {
      window.setTimeout(() => {
        document.querySelector(currentHash)?.scrollIntoView({ block: "start" });
      }, 0);
    }
    window.setTimeout(() => document.documentElement.classList.remove("is-lang-switching"), 420);
  }

  if (control.dataset.action === "billing") {
    billingMode = control.dataset.mode;
    render();
  }

  if (control.dataset.action === "program") {
    selectedProgram = Number(control.dataset.index);
    render();
  }
});

app.addEventListener("keydown", (event) => {
  const control = event.target.closest("[data-action='program']");
  if (!control || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  selectedProgram = Number(control.dataset.index);
  render();
});

app.addEventListener("submit", (event) => {
  if (!event.target.matches(".invite-form")) return;
  event.preventDefault();
  const input = event.target.querySelector("input");
  input.value = "";
  input.blur();
});

function render() {
  const t = translations[activeLang];
  document.documentElement.lang = activeLang;
  document.documentElement.dir = activeLang === "ar" ? "rtl" : "ltr";
  document.title = t.meta.title;
  app.innerHTML = `
    ${renderNavbar(t)}
    <main>
      ${renderHero(t)}
      ${renderPartners(t)}
      ${renderBenefits(t)}
      ${renderPrograms(t)}
      ${renderProcess(t)}
      ${renderCoaches(t)}
      ${renderPricing(t)}
      ${renderTestimonials(t)}
      ${renderFaq(t)}
      ${renderFinalCta(t)}
    </main>
    ${renderFooter(t)}
  `;
  observeReveals();
  bindKineticInteractions();
}

render();

function animateStatCounter(card) {
  const strong = card.querySelector(".count-up");
  const rawValue = card.dataset.statValue || strong?.textContent || "";
  if (!strong || card.dataset.counted === "true") return;
  card.dataset.counted = "true";

  const suffix = rawValue.replace(/[0-9.]/g, "");
  const numeric = Number.parseFloat(rawValue.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric)) return;

  const start = performance.now();
  const duration = 1100;
  const decimals = rawValue.includes(".") ? 1 : 0;
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    strong.textContent = `${(numeric * eased).toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      strong.textContent = rawValue;
    }
  };
  requestAnimationFrame(tick);
}

function bindKineticInteractions() {
  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  document.querySelectorAll(".diagonal-frame, .program-tile").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.setProperty("--rx", `${-y * 5}deg`);
      element.style.setProperty("--ry", `${x * 5}deg`);
    });
    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
    });
  });
}
