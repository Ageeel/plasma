(function () {
  const translations = {
    ar: {
      pageTitle: 'Plasma | حلول برمجية وإبداعية متكاملة',
      brandName: 'PLASMA',
      logoAlt: 'شعار Plasma',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      navHome: 'الرئيسية',
      navSoftware: 'البرمجيات',
      navGraphics: 'التصميم الجرافيكي',
      navMontage: 'المونتاج',
      navPortfolio: 'معرض الأعمال',
      navAbout: 'عن بلازما',
      ctaOrder: 'اطلب مشروعك',
      heroBadge: 'حلول تقنية وإبداعية تحت سقف واحد',
      heroTitleStart: 'نحوّل أفكارك إلى ',
      heroTitleHighlight: 'منتجات رقمية',
      heroTitleEnd: ' تنمو بأعمالك',
      heroDesc: 'في <strong>Plasma</strong> نصمم ونطوّر تطبيقات الجوال، المواقع الإلكترونية، والأنظمة المحاسبية، إلى جانب الهوية البصرية والمونتاج الاحترافي.',
      heroExplore: 'استكشف خدماتنا',
      heroAbout: 'تعرّف علينا',
      stat1Num: '+3',
      stat1Text: 'مسارات تقنية وإبداعية متكاملة',
      stat2Num: '100%',
      stat2Text: 'توافق مع الجوال والأجهزة الذكية',
      stat3Num: 'أداء سريع',
      stat3Text: 'كود نظيف وهيكلة خفيفة للتحميل',
      stat4Num: 'دعم مرن',
      stat4Text: 'متابعة مستمرة بعد التسليم',
      servicesTitle: 'خدماتنا الأساسية',
      servicesDesc: 'كل ما تحتاجه لبناء حضورك الرقمي وإدارة عملك بكفاءة',
      swTitle: 'تطوير البرمجيات',
      swDesc: 'تصميم وبناء تطبيقات الجوال، مواقع الويب الحديثة، والأنظمة المحاسبية المصممة خصيصاً لتسهيل عملياتك اليومية.',
      grTitle: 'التصميم الجرافيكي',
      grDesc: 'بناء الهويات البصرية، الشعارات، وتصاميم منصات التواصل الاجتماعي بأسلوب عصري يعكس احترافية علامتك التجارية.',
      moTitle: 'المونتاج والإنتاج المرئي',
      moDesc: 'إنتاج الفيديوهات الترويجية، تحرير المقاطع الإعلانية، وإضافة المؤثرات والترجمة بشكل يجذب الجمهور المستهدف.',
      serviceLink: 'عرض تفاصيل الخدمة ←',
      portfolioTitle: 'معرض الأعمال',
      portfolioDesc: 'اسحب داخل كل بطاقة لاستعراض آخر 5 أعمال منفذة',
      filterAll: 'الكل',
      filterSoftware: 'برمجيات',
      filterGraphics: 'تصميم جرافيكي',
      filterMontage: 'مونتاج',
      pSwHeading: 'أنظمة وتطبيقات برمجية',
      pSwDesc: 'حلول ويب وموبايل وأنظمة محاسبية مصممة لتسهيل التشغيل اليومي.',
      pGrHeading: 'هويات وتصاميم جرافيكية',
      pGrDesc: 'شعارات وهويات بصرية وحملات إعلانية متناسقة مع روح علامتك.',
      pMoHeading: 'مونتاج وإنتاج مرئي',
      pMoDesc: 'فيديوهات تعريفية وإعلانية بإيقاع جذاب وترجمة واضحة للجمهور.',
      similarProject: 'اطلب مشروعاً مشابهاً ←',
      similarDesign: 'اطلب تصميماً مشابهاً ←',
      similarMontage: 'اطلب مونتاجاً مشابهاً ←',
      lastPrefix: 'آخر',
      worksWord: 'أعمال',
      contactTitle: 'جاهز لبدء مشروعك القادم؟',
      contactDesc: 'أرسل تفاصيل مشروعك مباشرة وسيتواصل معك فريق Plasma في أقرب وقت.',
      namePlaceholder: 'اسمك الكامل',
      optSoftware: 'تطوير البرمجيات',
      optGraphics: 'التصميم الجرافيكي',
      optMontage: 'المونتاج والإنتاج المرئي',
      detailsPlaceholder: 'اكتب فكرة مشروعك باختصار...',
      sendWhatsapp: 'إرسال الطلب عبر واتساب',
      footerRights: '© 2026 Plasma. جميع الحقوق محفوظة.',
      footerTagline: 'برمجيات • تصميم جرافيكي • مونتاج',
      errNameDetails: 'يرجى إدخال الاسم وتفاصيل المشروع.',
      waSent: 'تم تجهيز رسالتك وفتح واتساب بنجاح.',
      waGreeting: 'مرحباً Plasma،',
      waName: 'الاسم',
      waService: 'الخدمة المطلوبة',
      waDetails: 'التفاصيل',
      langBtnLabel: 'EN',
      swPageTitle: 'Plasma | تطوير البرمجيات',
      swPageHeroTitleStart: 'حلول برمجية ',
      swPageHeroTitleHi: 'ذكية وسريعة',
      swPageHeroTitleEnd: ' لعملك',
      swPageHeroDesc: 'نبني تطبيقات الجوال، المواقع الإلكترونية، والأنظمة المحاسبية بواجهات عصرية وأداء مستقر.',
      swMobileTitle: 'تطبيقات الجوال',
      swMobileDesc: 'تطبيقات متوافقة مع الهواتف الذكية بتجربة استخدام سلسة وسرعة استجابة عالية.',
      swWebTitle: 'مواقع الويب',
      swWebDesc: 'مواقع تعريفية وتجارية سريعة التصفح ومتوافقة مع جميع الشاشات ومحركات البحث.',
      swAccTitle: 'الأنظمة المحاسبية',
      swAccDesc: 'أنظمة مخصصة لإدارة المبيعات، الفواتير، المصروفات، والتقارير المالية بدقة.',
      swCtaTitle: 'هل لديك فكرة تطبيق أو نظام؟',
      swCtaDesc: 'شاركنا متطلباتك وسنقوم بتحويلها إلى منتج عملي جاهز للاستخدام.',
      grPageTitle: 'Plasma | التصميم الجرافيكي',
      grPageHeroTitleStart: 'هوية بصرية ',
      grPageHeroTitleHi: 'مبتكرة',
      grPageHeroTitleEnd: ' تلفت الأنظار',
      grPageHeroDesc: 'نصمم الشعارات والهويات البصرية ومحتوى التواصل الاجتماعي بأسلوب عصري متناسق.',
      grLogoTitle: 'الشعارات والهوية البصرية',
      grLogoDesc: 'بناء شخصية بصرية متكاملة لعلامتك التجارية تسهل تمييزها في السوق.',
      grSocialTitle: 'تصاميم السوشيال ميديا',
      grSocialDesc: 'محتوى بصري جذاب يرفع التفاعل مع منشوراتك وحملاتك الإعلانية.',
      grPrintTitle: 'المطبوعات والبروفايلات',
      grPrintDesc: 'تصميم الملفات التعريفية، البروشورات، والبطاقات الشخصية بأسلوب أنيق.',
      grCtaTitle: 'اجعل علامتك التجارية لا تُنسى',
      grCtaDesc: 'تواصل معنا لتصميم هوية بصرية أو باقة تصاميم تناسب مشروعك.',
      moPageTitle: 'Plasma | المونتاج والإنتاج المرئي',
      moPageHeroTitleStart: 'محتوى مرئي ',
      moPageHeroTitleHi: 'احترافي',
      moPageHeroTitleEnd: ' يروي قصتك',
      moPageHeroDesc: 'ننتج ونحرر الفيديوهات الترويجية والإعلانية بأسلوب جذاب وإيقاع بصري متوازن.',
      moPromoTitle: 'الفيديوهات الترويجية',
      moPromoDesc: 'مقاطع تعريفية لخدماتك ومنتجاتك مع تنسيق الألوان والصوت والترجمة.',
      moReelsTitle: 'مقاطع ريلز وإعلانات',
      moReelsDesc: 'تحرير سريع ومشوق مخصص لمنصات الفيديو القصيرة والإعلانات الرقمية.',
      moAudioTitle: 'تحسين الصوت والترجمة',
      moAudioDesc: 'تنقية الصوت ودمج التعليق الصوتي والترجمة العربية أو الإنجليزية بدقة.',
      moCtaTitle: 'هل لديك فيديو تريد تنفيذه؟',
      moCtaDesc: 'أرسل فكرة الفيديو أو المواد الخام وسنحوّلها إلى عرض مرئي احترافي.',
      abPageTitle: 'Plasma | عن بلازما',
      abPageHeroTitleStart: 'شريكك الرقمي في ',
      abPageHeroTitleHi: 'الابتكار والتنفيذ',
      abPageHeroTitleEnd: '',
      abPageHeroDesc: 'في <strong>Plasma</strong> نجمع بين البرمجة الحديثة، التصميم الإبداعي، والإنتاج المرئي لتقديم حلول متكاملة تساعد المشاريع على النمو بثقة.',
      abVisionTitle: 'رؤيتنا',
      abVisionDesc: 'تمكين رواد الأعمال والشركات من امتلاك أدوات رقمية وهوية بصرية قوية تواكب العصر وتمنحهم ميزة تنافسية واضحة.',
      abMethodTitle: 'منهجية العمل',
      abMethodDesc: 'نبدأ بفهم فكرتك بدقة، ثم نصمم النموذج الأنسب، وننفذ بخطوات واضحة مع متابعة مستمرة حتى التسليم النهائي.',
      abCtaTitle: 'لنبني مشروعك معاً',
      abCtaDesc: 'تواصل معنا مباشرة لمناقشة التفاصيل وتحديد خطة العمل المناسبة لك.'
    },
    en: {
      pageTitle: 'Plasma | Integrated Software & Creative Solutions',
      brandName: 'PLASMA',
      logoAlt: 'Plasma Logo',
      openMenu: 'Open Menu',
      closeMenu: 'Close Menu',
      navHome: 'Home',
      navSoftware: 'Software',
      navGraphics: 'Graphic Design',
      navMontage: 'Montage',
      navPortfolio: 'Portfolio',
      navAbout: 'About',
      ctaOrder: 'Order Project',
      heroBadge: 'Tech & Creative Solutions Under One Roof',
      heroTitleStart: 'Turning Ideas Into ',
      heroTitleHighlight: 'Digital Products',
      heroTitleEnd: ' That Scale',
      heroDesc: 'At <strong>Plasma</strong>, we design and build mobile apps, websites, and accounting systems—alongside brand identity and professional video editing.',
      heroExplore: 'Explore Services',
      heroAbout: 'About Us',
      stat1Num: '3+',
      stat1Text: 'Integrated tech & creative tracks',
      stat2Num: '100%',
      stat2Text: 'Mobile & smart device ready',
      stat3Num: 'Fast',
      stat3Text: 'Clean code & lightweight structure',
      stat4Num: 'Flexible',
      stat4Text: 'Ongoing support after delivery',
      servicesTitle: 'Core Services',
      servicesDesc: 'Everything you need to build your digital presence and run operations smoothly',
      swTitle: 'Software Development',
      swDesc: 'Designing and building mobile apps, modern websites, and accounting systems tailored to your daily workflows.',
      grTitle: 'Graphic Design',
      grDesc: 'Crafting brand identities, logos, and social media visuals that reflect your business professionalism.',
      moTitle: 'Montage & Video Production',
      moDesc: 'Producing promos, editing ads, and adding motion effects and subtitles that engage your target audience.',
      serviceLink: 'View service details →',
      portfolioTitle: 'Portfolio',
      portfolioDesc: 'Swipe inside each card to browse the latest 5 completed works',
      filterAll: 'All',
      filterSoftware: 'Software',
      filterGraphics: 'Graphic Design',
      filterMontage: 'Montage',
      pSwHeading: 'Systems & Apps',
      pSwDesc: 'Web, mobile, and accounting solutions built for smooth daily operations.',
      pGrHeading: 'Brands & Visuals',
      pGrDesc: 'Logos, identities, and ad campaigns aligned with your brand.',
      pMoHeading: 'Montage & Video',
      pMoDesc: 'Promo and ad videos with engaging pacing and clear subtitles.',
      similarProject: 'Request similar project →',
      similarDesign: 'Request similar design →',
      similarMontage: 'Request similar montage →',
      lastPrefix: 'Latest',
      worksWord: 'works',
      contactTitle: 'Ready to Start Your Next Project?',
      contactDesc: 'Send your project details directly and the Plasma team will reach out soon.',
      namePlaceholder: 'Your Full Name',
      optSoftware: 'Software Development',
      optGraphics: 'Graphic Design',
      optMontage: 'Montage & Video Production',
      detailsPlaceholder: 'Briefly describe your project idea...',
      sendWhatsapp: 'Send Request via WhatsApp',
      footerRights: '© 2026 Plasma. All rights reserved.',
      footerTagline: 'Software • Graphic Design • Montage',
      errNameDetails: 'Please enter your name and project details.',
      waSent: 'Your message is ready and WhatsApp has been opened.',
      waGreeting: 'Hello Plasma,',
      waName: 'Name',
      waService: 'Service',
      waDetails: 'Details',
      langBtnLabel: 'عربي',
      swPageTitle: 'Plasma | Software Development',
      swPageHeroTitleStart: 'Smart, Fast ',
      swPageHeroTitleHi: 'Software Solutions',
      swPageHeroTitleEnd: ' for Your Business',
      swPageHeroDesc: 'We build mobile apps, websites, and accounting systems with modern interfaces and reliable performance.',
      swMobileTitle: 'Mobile Apps',
      swMobileDesc: 'Smart-device apps with smooth UX and high responsiveness.',
      swWebTitle: 'Websites',
      swWebDesc: 'Fast landing and business sites tailored for all screens and SEO.',
      swAccTitle: 'Accounting Systems',
      swAccDesc: 'Custom systems for sales, invoices, expenses, and accurate financial reports.',
      swCtaTitle: 'Have an app or system idea?',
      swCtaDesc: 'Share your requirements and we will turn them into a ready-to-use product.',
      grPageTitle: 'Plasma | Graphic Design',
      grPageHeroTitleStart: 'Creative ',
      grPageHeroTitleHi: 'Brand Identity',
      grPageHeroTitleEnd: ' That Stands Out',
      grPageHeroDesc: 'We craft logos, brand systems, and social media visuals with cohesive modern style.',
      grLogoTitle: 'Logos & Brand Identity',
      grLogoDesc: 'A complete visual personality that makes your brand unmistakable.',
      grSocialTitle: 'Social Media Visuals',
      grSocialDesc: 'Engaging graphics that boost interaction across posts and ad campaigns.',
      grPrintTitle: 'Print & Profiles',
      grPrintDesc: 'Company profiles, brochures, and business cards with clean layout.',
      grCtaTitle: 'Make your brand unforgettable',
      grCtaDesc: 'Contact us for a brand identity or design pack tailored to your project.',
      moPageTitle: 'Plasma | Montage & Video Production',
      moPageHeroTitleStart: 'Professional ',
      moPageHeroTitleHi: 'Visual Content',
      moPageHeroTitleEnd: ' That Tells Your Story',
      moPageHeroDesc: 'We produce and edit promotional and ad videos with balanced pacing.',
      moPromoTitle: 'Promotional Videos',
      moPromoDesc: 'Showcase videos for your services and products with color, audio, and captions.',
      moReelsTitle: 'Reels & Ads',
      moReelsDesc: 'Fast, engaging edits tailored for short-form video and digital ads.',
      moAudioTitle: 'Audio & Subtitles',
      moAudioDesc: 'Voice cleanup, narration mixing, and accurate Arabic or English subtitles.',
      moCtaTitle: 'Have a video to produce?',
      moCtaDesc: 'Send your idea or raw footage and we will turn it into a polished video.',
      abPageTitle: 'Plasma | About Us',
      abPageHeroTitleStart: 'Your Digital Partner in ',
      abPageHeroTitleHi: 'Innovation & Execution',
      abPageHeroTitleEnd: '',
      abPageHeroDesc: 'At <strong>Plasma</strong>, we combine modern engineering, creative design, and video production to help businesses grow.',
      abVisionTitle: 'Our Vision',
      abVisionDesc: 'Empowering founders and companies with digital tools and strong brand identity.',
      abMethodTitle: 'How We Work',
      abMethodDesc: 'We understand your goal, design the right fit, and execute with continuous follow-up.',
      abCtaTitle: 'Let’s Build Together',
      abCtaDesc: 'Reach out directly to discuss details and plan your next project.'
    }
  };

  let currentLang = localStorage.getItem('plasma_lang') || 'ar';
  if (!translations[currentLang]) currentLang = 'ar';
  const getDict = () => translations[currentLang];

  // 1) إدارة القائمة الجانبية SideNavbar
  const openBtn = document.getElementById('openSidenav');
  const closeBtn = document.getElementById('closeSidenav');
  const sidenav = document.getElementById('sidenav');
  const backdrop = document.getElementById('sidenavBackdrop');

  if (openBtn && closeBtn && sidenav && backdrop) {
    const setSidenavState = (isOpen) => {
      sidenav.classList.toggle('active', isOpen);
      backdrop.classList.toggle('active', isOpen);
      document.body.classList.toggle('sidenav-open', isOpen);
      sidenav.setAttribute('aria-hidden', String(!isOpen));
      openBtn.setAttribute('aria-expanded', String(isOpen));
    };

    openBtn.addEventListener('click', () => setSidenavState(true));
    closeBtn.addEventListener('click', () => setSidenavState(false));
    backdrop.addEventListener('click', () => setSidenavState(false));

    sidenav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setSidenavState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidenav.classList.contains('active')) {
        setSidenavState(false);
      }
    });
  }

  // 2) سلايدر قابل للسحب لآخر 5 عناصر داخل كل بطاقة Portfolio
  const slidersApi = [];
  document.querySelectorAll('.portfolio-slider').forEach((slider) => {
    const track = slider.querySelector('.portfolio-track');
    const slides = track ? Array.from(track.querySelectorAll('.portfolio-slide')) : [];
    const prevBtn = slider.querySelector('.slider-nav.prev');
    const nextBtn = slider.querySelector('.slider-nav.next');
    const card = slider.closest('.portfolio-card');
    const dotsWrap = card ? card.querySelector('.slider-dots') : null;
    const countEl = card ? card.querySelector('.portfolio-count') : null;

    if (!track || !slides.length) return;

    const total = slides.length;
    const dots = [];
    let currentIndex = 0;

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => {
          track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    const updateUI = () => {
      const idx = Math.min(
        total - 1,
        Math.max(0, Math.round(Math.abs(track.scrollLeft) / Math.max(1, track.clientWidth)))
      );
      currentIndex = idx;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      const t = getDict();
      if (countEl) {
        countEl.textContent = `${t.lastPrefix} ${total} ${t.worksWord} • ${idx + 1}/${total}`;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex - 1 + total) % total;
        track.scrollTo({ left: nextIdx * track.clientWidth, behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex + 1) % total;
        track.scrollTo({ left: nextIdx * track.clientWidth, behavior: 'smooth' });
      });
    }

    track.addEventListener('scroll', updateUI, { passive: true });
    window.addEventListener('resize', updateUI);
    slidersApi.push({ updateUI });
    updateUI();
  });

  // 3) تطبيق اللغة والاتجاه (AR/RTL <-> EN/LTR)
  const applyLanguage = (lang) => {
    currentLang = translations[lang] ? lang : 'ar';
    localStorage.setItem('plasma_lang', currentLang);
    const t = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const titleKey = document.body.dataset.titleKey || 'pageTitle';
    if (t[titleKey]) document.title = t[titleKey];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (t[key] !== undefined) el.setAttribute('alt', t[key]);
    });

    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      btn.textContent = t.langBtnLabel;
    });

    slidersApi.forEach((s) => s.updateUI());
  };

  document.querySelectorAll('.lang-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
  });

  // 4) نموذج الطلب السريع (آمن بدون API Keys على GitHub Pages)
  const form = document.getElementById('quickOrderForm');
  const statusEl = document.getElementById('formStatus');

  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = getDict();
      const name = document.getElementById('orderName').value.trim();
      const serviceSelect = document.getElementById('orderService');
      const serviceText = serviceSelect.options[serviceSelect.selectedIndex]?.text || serviceSelect.value;
      const details = document.getElementById('orderDetails').value.trim();

      if (!name || !details) {
        statusEl.textContent = t.errNameDetails;
        return;
      }

      const message = encodeURIComponent(
        `${t.waGreeting}\n${t.waName}: ${name}\n${t.waService}: ${serviceText}\n${t.waDetails}: ${details}`
      );

      // ضع رقم واتساب الشركة بصيغة دولية بدون + أو مسافات
      const whatsappNumber = '249000000000';
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener');
      statusEl.textContent = t.waSent;
      form.reset();
    });
  }

  // 5) تصفية معرض الأعمال Portfolio
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  if (filterBtns.length && portfolioCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        portfolioCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  applyLanguage(currentLang);
})();
