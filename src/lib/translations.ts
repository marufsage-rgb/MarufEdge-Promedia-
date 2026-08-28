export type Language = 'en' | 'ar';

export interface TranslationSchema {
  nav: {
    services: string;
    growthTrend: string;
    successStories: string;
    videoLab: string;
    keyActive: string;
    selectKey: string;
    whatsapp: string;
    themeDark: string;
    themeLight: string;
    toggleTheme: string;
  };
  locationBadge: {
    country: string;
    city: string;
    area: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    ctaHeader: string;
    pills: {
      webApps: string;
      ecommerce: string;
      arabicSeo: string;
    };
    whatsappBtn: string;
  };
  services: {
    ads: {
      title: string;
      description: string;
    };
    web: {
      title: string;
      description: string;
    };
    branding: {
      title: string;
      description: string;
    };
    seo: {
      title: string;
      description: string;
    };
  };
  growthTrend: {
    badge: string;
    title: string;
    subtitle: string;
    sectors: {
      retail: {
        name: string;
        description: string;
      };
      ecommerce: {
        name: string;
        description: string;
      };
      b2b: {
        name: string;
        description: string;
      };
    };
    curveSuffix: string;
    highlightLabel: string;
    metrics: {
      all: string;
      reach: string;
      conversions: string;
    };
    chartLegend: {
      reach: string;
      conversions: string;
    };
    tooltip: {
      reachLabel: string;
      conversionsLabel: string;
      cpaLabel: string;
      revenueLiftLabel: string;
      unitPeople: string;
      unitLeads: string;
      unitOmr: string;
    };
    timeline: {
      m1: { stage: string };
      m2: { stage: string };
      m3: { stage: string };
      m4: { stage: string };
      m5: { stage: string };
      m6: { stage: string };
    };
    highlights: {
      retail: {
        reach: string;
        conversions: string;
        cpa: string;
        rev: string;
      };
      ecommerce: {
        reach: string;
        conversions: string;
        cpa: string;
        rev: string;
      };
      b2b: {
        reach: string;
        conversions: string;
        cpa: string;
        rev: string;
      };
    };
  };
  successStories: {
    badge: string;
    title: string;
    subtitle: string;
    ratingText: string;
    ratingSub: string;
    filters: {
      all: string;
      erp: string;
      ads: string;
      seo: string;
      web: string;
    };
    verifiedTag: string;
    carousel: {
      touchHint: string;
      prevBtn: string;
      nextBtn: string;
      pause: string;
      play: string;
      slideCount: string;
      viewGrid: string;
      viewCarousel: string;
      askAboutProject: string;
      verifiedClient: string;
    };
    ctaBanner: {
      badge: string;
      title: string;
      subtitle: string;
      button: string;
    };
    stories: {
      alyarmook: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
      almaha: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
      muscatAuto: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
      naseem: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
      omanElite: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
      zahrat: {
        client: string;
        clientTitle: string;
        company: string;
        industry: string;
        location: string;
        categoryLabel: string;
        quote: string;
        res1: { label: string; value: string; detail: string };
        res2: { label: string; value: string; detail: string };
        res3: { label: string; value: string; detail: string };
        tags: string[];
      };
    };
  };
  videoLab: {
    badge: string;
    title: string;
    subtitle: string;
    feature1: string;
    feature2: string;
    keyRequiredTitle: string;
    selectKeyBtn: string;
    dropImage: string;
    selectSourceBtn: string;
    renderVideoBtn: string;
    changeImageBtn: string;
    resetLabBtn: string;
    initEngine: string;
    uploadingScene: string;
    analyzingFrames: string;
    renderingTextures: string;
    exportingVideo: string;
    readyStatus: string;
    keyError: string;
  };
  contactForm: {
    badge: string;
    title: string;
    subtitle: string;
    altToWhatsapp: string;
    orContactWhatsapp: string;
    fields: {
      name: {
        label: string;
        placeholder: string;
        error: string;
      };
      email: {
        label: string;
        placeholder: string;
        error: string;
      };
      service: {
        label: string;
        placeholder: string;
        error: string;
        options: {
          web: string;
          ads: string;
          seo: string;
          branding: string;
          erp: string;
          ai: string;
        };
      };
      phone: {
        label: string;
        placeholder: string;
        hint: string;
      };
      message: {
        label: string;
        placeholder: string;
      };
    };
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successMessage: string;
    responseTime: string;
    submitAnotherBtn: string;
    capturedBadge: string;
    privacyNote: string;
    savedStateBadge: string;
  };
  footer: {
    copyright: string;
    address: string;
    privacy: string;
    terms: string;
    contactSupport: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      services: 'Services',
      growthTrend: 'Growth Trend',
      successStories: 'Success Stories',
      videoLab: 'AI Lab',
      keyActive: 'Key Active',
      selectKey: 'Select Key',
      whatsapp: '96522902',
      themeDark: 'Dark Mode',
      themeLight: 'Light Mode',
      toggleTheme: 'Switch Theme'
    },
    locationBadge: {
      country: 'Oman',
      city: 'Muscat',
      area: 'Mabellah'
    },
    hero: {
      tagline: 'MarufEdge ProMedia',
      title: 'Build Your Digital Presence on Solid Code',
      subtitle: "Sultanate of Oman's specialists in Premium Web Development, Meta Ads, and 3D Branding. We use fundamental HTML/CSS mastery mixed with AI to scale Muscat's SMEs.",
      ctaHeader: 'Modern Web & Marketing Solutions',
      pills: {
        webApps: 'Web Apps',
        ecommerce: 'E-Commerce',
        arabicSeo: 'Arabic SEO'
      },
      whatsappBtn: 'WhatsApp: 96522902'
    },
    services: {
      ads: {
        title: 'Ads Management',
        description: 'Meta & Google campaigns for Muscat shops'
      },
      web: {
        title: 'Custom Web Systems',
        description: 'High-speed HTML/CSS modern web architecture'
      },
      branding: {
        title: '3D Branding',
        description: 'Cinematic visuals and high-end graphics'
      },
      seo: {
        title: 'Local SEO',
        description: 'First-page ranking for Omani businesses'
      }
    },
    growthTrend: {
      badge: 'Projected ROI & Growth Trajectory',
      title: 'Predictable Scale: 6-Month Trajectory',
      subtitle: 'Visualize the mathematical compound effect of our high-speed technical infrastructure, bilingual ad funnels, and automated WhatsApp CRM systems across Omani SMEs.',
      sectors: {
        retail: {
          name: 'Retail & Showrooms',
          description: 'Muscat & Seeb retail stores adopting Google Maps 3-Pack and WhatsApp CRM routing.'
        },
        ecommerce: {
          name: 'E-Commerce & Online Store',
          description: 'Bilingual storefronts with sub-1s load times, Thawani Pay, and Meta dynamic ads.'
        },
        b2b: {
          name: 'B2B & Industrial Distribution',
          description: 'Corporate contractors & wholesalers using AppSheet ERP and LinkedIn high-ticket lead funnels.'
        }
      },
      curveSuffix: 'Implementation Curve',
      highlightLabel: 'Highlight:',
      metrics: {
        all: 'All Metrics',
        reach: 'Audience Reach',
        conversions: 'Conversions'
      },
      chartLegend: {
        reach: 'Audience Reach',
        conversions: 'Direct Conversions'
      },
      tooltip: {
        reachLabel: 'Verified Audience Reach:',
        conversionsLabel: 'Direct Conversions:',
        cpaLabel: 'Cost Per Lead (CPA):',
        revenueLiftLabel: 'Cumulative Revenue Lift:',
        unitPeople: 'people',
        unitLeads: 'leads/orders',
        unitOmr: 'OMR'
      },
      timeline: {
        m1: { stage: 'Pre-Audit Baseline' },
        m2: { stage: 'Speed & Maps Setup' },
        m3: { stage: 'Dual-Lang Ads Launch' },
        m4: { stage: 'WhatsApp CRM Bot' },
        m5: { stage: 'Retargeting Engine' },
        m6: { stage: 'Market Dominance' }
      },
      highlights: {
        retail: {
          reach: 'Audience Reach',
          conversions: 'Direct Conversions',
          cpa: 'Cost Per Acquisition',
          rev: 'Revenue Growth'
        },
        ecommerce: {
          reach: 'Shopper Reach',
          conversions: 'Monthly Orders',
          cpa: 'Cost Per Order',
          rev: 'ROAS Multiplier'
        },
        b2b: {
          reach: 'B2B Inquiries',
          conversions: 'Contract Win Rate',
          cpa: 'Cost Per Inquiry',
          rev: 'B2B Pipeline'
        }
      }
    },
    successStories: {
      badge: 'Proven Client Transformations',
      title: 'Real Results Across Muscat & Oman',
      subtitle: 'Explore how Omani SMEs, retail brands, and B2B distributors achieved measurable growth with our tailored digital engines and ERP integrations.',
      ratingText: '5.0 Verified Rating',
      ratingSub: 'Across Oman SMEs',
      filters: {
        all: 'All Case Studies',
        erp: 'Workflow & ERP',
        ads: 'Paid Ads & Funnels',
        seo: 'Maps & Local SEO',
        web: 'Web & E-Commerce'
      },
      verifiedTag: 'Verified Oman SME Transformation',
      carousel: {
        touchHint: 'Swipe left/right or use arrows to explore real Omani case studies',
        prevBtn: 'Previous Testimonial',
        nextBtn: 'Next Testimonial',
        pause: 'Pause Autoplay',
        play: 'Resume Autoplay',
        slideCount: 'Testimonial',
        viewGrid: 'Full Grid View',
        viewCarousel: 'Interactive Carousel',
        askAboutProject: 'Inquire About Similar Setup',
        verifiedClient: 'Verified Omani SME'
      },
      ctaBanner: {
        badge: 'Ready for Your Success Story?',
        title: "Let's Engineer Your Company's Growth Engine",
        subtitle: 'Receive a complimentary technical & search visibility audit tailored specifically for your Oman business.',
        button: 'Discuss Your Project on WhatsApp'
      },
      stories: {
        alyarmook: {
          client: 'Operations & B2B Team',
          clientTitle: 'Commercial & Logistics Division',
          company: 'Al Yarmook Modern Trading LLC',
          industry: 'Wholesale & B2B Distribution',
          location: 'Mabella & Muscat, Oman',
          categoryLabel: 'Workflow Digitization & ERP',
          quote: 'Maruf digitized our entire field sales and inventory workflow. Moving from paper orders to real-time AppSheet syncing transformed our multi-branch delivery speed in Muscat and eliminated daily billing delays.',
          res1: { label: 'B2B Sales Flow', value: '+340%', detail: 'Faster order fulfillment across branches' },
          res2: { label: 'Paperless CRM', value: '100%', detail: 'Eliminated manual paper order bottlenecks' },
          res3: { label: 'Multi-Branch Sync', value: '4 Hubs', detail: 'Centralized live inventory database' },
          tags: ['AppSheet CRM', 'Multi-Branch ERP', 'Field Sales Automation', 'Mabella Hub']
        },
        almaha: {
          client: 'Tariq Al Balushi',
          clientTitle: 'Managing Founder',
          company: 'Al Maha Gourmet Confectionery',
          industry: 'Premium Retail & Hospitality',
          location: 'Seeb & Muscat, Oman',
          categoryLabel: 'Meta & TikTok Ads Funnel',
          quote: 'The dual-language Arabic/English ad funnels and automated WhatsApp routing gave us immediate access to high-intent shoppers across Muscat. We saw an immediate surge in weekend orders and corporate gifting deals.',
          res1: { label: 'Return on Ad Spend', value: '4.8x', detail: 'High-conversion localized Meta campaigns' },
          res2: { label: 'WhatsApp Conversions', value: '92%', detail: 'Direct frictionless buyer conversion rate' },
          res3: { label: 'Foot Traffic Surge', value: '+180%', detail: 'In-store visits from Instagram video ads' },
          tags: ['Dual-Language Funnels', 'WhatsApp CRM Routing', 'TikTok Ads', 'Muscat Targeting']
        },
        muscatAuto: {
          client: 'Rashid Al Harthy',
          clientTitle: 'Managing Partner',
          company: 'Muscat Precision Auto Detailing',
          industry: 'Automotive & Luxury Services',
          location: 'Mabella Industrial, Oman',
          categoryLabel: 'Google Maps & Local SEO',
          quote: 'Our Google Maps profile went from buried on page 3 to the #1 spot in Mabella within 45 days. We now capture over 60% of local search clicks and receive 15+ verified customer bookings every single day.',
          res1: { label: 'Google Maps Rank', value: '#1 Pack', detail: 'Top 3 local pack across Muscat keywords' },
          res2: { label: 'Inbound Inquiries', value: '+260%', detail: 'High-intent direct phone & map calls' },
          res3: { label: 'Response Time', value: '<30 Min', detail: 'Automated WhatsApp customer intake' },
          tags: ['Google Maps 3-Pack', 'NAP Directory Consistency', 'Active Review System', 'Local SEO']
        },
        naseem: {
          client: 'Farhan Ahmed',
          clientTitle: 'General Manager',
          company: 'Naseem Al Khaleej Retail',
          industry: 'Home Goods & E-Commerce',
          location: 'Muscat & Salalah, Oman',
          categoryLabel: 'Web Systems & E-Commerce',
          quote: 'MarufEdge delivered not just a lightning-fast bilingual web storefront, but full backend architecture that connects our physical warehouse directly with our online catalog. Clean code that performs.',
          res1: { label: 'Online Sales Growth', value: '+140%', detail: 'Quarter-over-quarter digital revenue' },
          res2: { label: 'Page Load Speed', value: '0.8s', detail: 'Mobile-first ultra-responsive architecture' },
          res3: { label: 'Bilingual Catalog', value: '100%', detail: 'Arabic & English native UX integration' },
          tags: ['WooCommerce Web App', 'Custom Speed Tuning', 'Arabic Typography', 'Inventory Sync']
        },
        omanElite: {
          client: 'Eng. Salim Al Maamari',
          clientTitle: 'Chief Executive Officer',
          company: 'Oman Elite Industrial Supplies',
          industry: 'Engineering & B2B Commercial',
          location: 'Ruwi Commercial District, Muscat',
          categoryLabel: 'B2B Strategy & Lead Flow',
          quote: 'Their B2B outreach and LinkedIn funnel aligned precisely with Omani commercial hierarchies and contract procurement. We secured eight long-term institutional supply agreements in under 6 months.',
          res1: { label: 'Corporate Contracts', value: '8 Won', detail: 'High-ticket annual supply agreements' },
          res2: { label: 'Cost Per Acquisition', value: '-45%', detail: 'Highly surgical audience targeting' },
          res3: { label: 'SLA Speed', value: '1 Hour', detail: 'Automated procurement response pipeline' },
          tags: ['LinkedIn B2B Ads', 'Contract Funnel', 'Enterprise CRM', 'Ruwi Commercial']
        },
        zahrat: {
          client: 'Maryam Al Lawati',
          clientTitle: 'Founder & Creative Director',
          company: 'Zahrat Al Sharq Café & Lounge',
          industry: 'Food & Beverage / Lifestyle',
          location: 'Al Khuwair, Muscat, Oman',
          categoryLabel: '3D Video & Motion Branding',
          quote: 'The 3D motion visuals and AI-driven video clips transformed how customers perceive our venue. Our weekend reservations are now completely booked out 2 to 3 weeks ahead through WhatsApp.',
          res1: { label: 'Video Reach', value: '120K+', detail: 'Verified local Muscat Reel views' },
          res2: { label: 'Booking Capacity', value: '100%', detail: 'Fully booked weekend reservation slots' },
          res3: { label: 'Direct WhatsApp Chats', value: '+310%', detail: 'Click-to-chat engagement surge' },
          tags: ['3D Motion Graphics', 'AI Video Generation', 'Viral Reels Ads', 'Al Khuwair']
        }
      }
    },
    videoLab: {
      badge: 'AI Video Lab',
      title: 'Animate your business',
      subtitle: "Experience the future of marketing with our Veo 3.1 AI. Upload an image of your shop and we'll generate a cinematic video ad in seconds.",
      feature1: '720p Optimized Resolution',
      feature2: 'Cinematic Camera Motion',
      keyRequiredTitle: 'Veo Key Required',
      selectKeyBtn: 'Select Key',
      dropImage: 'Drop shop image to animate',
      selectSourceBtn: 'Select Source',
      renderVideoBtn: 'Render Video',
      changeImageBtn: 'Change',
      resetLabBtn: 'Reset Lab',
      initEngine: 'Initializing Veo Engine...',
      uploadingScene: 'Uploading scene for rendering...',
      analyzingFrames: 'Analyzing frames...',
      renderingTextures: 'Rendering textures...',
      exportingVideo: 'Exporting final video...',
      readyStatus: 'Ready!',
      keyError: 'Please select a Veo API key to generate videos.'
    },
    contactForm: {
      badge: 'Direct Lead Inquiry',
      title: 'Request a Project Consultation',
      subtitle: 'Prefer email or a formal proposal instead of WhatsApp? Leave your details below and our technical leads in Muscat will reach out within 2 business hours.',
      altToWhatsapp: 'Alternative to instant WhatsApp messaging',
      orContactWhatsapp: 'Need immediate response? Chat directly on WhatsApp',
      fields: {
        name: {
          label: 'Full Name / Company Name',
          placeholder: 'e.g. Salim Al-Maamari (Al-Waha Trading)',
          error: 'Please enter your name or company name (min 2 characters)'
        },
        email: {
          label: 'Business Email Address',
          placeholder: 'name@company.om',
          error: 'Please enter a valid email address'
        },
        service: {
          label: 'Service of Interest',
          placeholder: 'Select a solution...',
          error: 'Please select the primary service you are interested in',
          options: {
            web: 'High-Speed Web App & Custom Architecture',
            ads: 'Meta & Google Ads Campaign Management',
            seo: 'Local SEO & Google Maps 3-Pack',
            branding: '3D Visual Identity & Branding',
            erp: 'AppSheet ERP & Workflow Automation',
            ai: 'AI Video Production & Media'
          }
        },
        phone: {
          label: 'Phone Number (Optional)',
          placeholder: '+968 9652 2902',
          hint: 'For priority callback or SMS notification'
        },
        message: {
          label: 'Project Overview / Goals (Optional)',
          placeholder: 'Briefly describe your timeline, current challenge, or goals...'
        }
      },
      submitBtn: 'Submit Lead Inquiry',
      submitting: 'Submitting Inquiry...',
      successTitle: 'Inquiry Received Successfully!',
      successMessage: 'Thank you for reaching out. We have logged your request in our system and our Muscat digital team will review your specifications promptly.',
      responseTime: 'Average response turnaround: < 2 Hours (Sunday–Thursday)',
      submitAnotherBtn: 'Submit Another Inquiry',
      capturedBadge: 'Captured Lead Details',
      privacyNote: 'Your information is confidential and used solely for project estimation and consultation.',
      savedStateBadge: 'Stored in local component state'
    },
    footer: {
      copyright: '© 2026 MarufEdge ProMedia • High-Energy • Confident • Professional',
      address: 'Mabellah industrial, Muscat, Sultanate of Oman',
      privacy: 'Privacy',
      terms: 'Terms',
      contactSupport: 'Contact Support'
    }
  },
  ar: {
    nav: {
      services: 'خدماتنا',
      growthTrend: 'مسار النمو',
      successStories: 'قصص النجاح',
      videoLab: 'مختبر الذكاء الاصطناعي',
      keyActive: 'المفتاح مفعل',
      selectKey: 'تفعيل المفتاح',
      whatsapp: '٩٦٥٢٢٩٠٢',
      themeDark: 'الوضع الليلي',
      themeLight: 'الوضع النهاري',
      toggleTheme: 'تبديل المظهر'
    },
    locationBadge: {
      country: 'سلطنة عمان',
      city: 'مسقط',
      area: 'المعبيلة الصناعية'
    },
    hero: {
      tagline: 'ماروف إيدج بروميديا',
      title: 'ابنِ حضورك الرقمي على بنية برمجية صلبة',
      subtitle: 'متخصصون في سلطنة عمان في تطوير الويب المتقدم، إعلانات ميتا وجوجل، والهوية البصرية ثلاثية الأبعاد. ندمج إتقان HTML/CSS مع الذكاء الاصطناعي لتنمية الشركات في مسقط.',
      ctaHeader: 'حلول الويب والتسويق الحديثة',
      pills: {
        webApps: 'تطبيقات ويب فائقة السرعة',
        ecommerce: 'متاجر إلكترونية',
        arabicSeo: 'سيو محلي في عمان'
      },
      whatsappBtn: 'واتساب: 96522902'
    },
    services: {
      ads: {
        title: 'إدارة الإعلانات الممولة',
        description: 'حملات ميتا وجوجل المتخصصة لمتاجر وشركات مسقط'
      },
      web: {
        title: 'أنظمة ويب مخصصة',
        description: 'بنية برمجية فائقة السرعة وتطبيقات حديثة'
      },
      branding: {
        title: 'هوية بصرية ثلاثية الأبعاد',
        description: 'مؤثرات سينمائية وتصاميم جرافيك راقية للعلامة التجارية'
      },
      seo: {
        title: 'تحسين محركات البحث المحلي',
        description: 'تصدر نتائج خرائط جوجل والصفحة الأولى في عمان'
      }
    },
    growthTrend: {
      badge: 'العائد المتوقع ومسار النمو التراكمي',
      title: 'نمو رقمي قابل للقياس: مسار ٦ أشهر',
      subtitle: 'شاهد التأثير الرياضي المضاعف للبنية البرمجية عالية السرعة، والحملات الإعلانية الثنائية، وأتمتة مسارات الواتساب CRM للشركات العمانية.',
      sectors: {
        retail: {
          name: 'المتاجر والمعارض التجارية',
          description: 'متاجر مسقط والسيب المعتمدة على حزمة خرائط جوجل وتوجيه محادثات الواتساب CRM.'
        },
        ecommerce: {
          name: 'المتاجر الإلكترونية والتجزئة',
          description: 'متاجر ثنائية اللغة بتحميل أقل من ثانية، بوابة ثواني، وإعلانات ميتا الديناميكية.'
        },
        b2b: {
          name: 'الشركات وتوزيع B2B',
          description: 'المقاولون والتجار المعتمدون على أتمتة AppSheet ERP وقنوات لينكدإن للصفقات الكبرى.'
        }
      },
      curveSuffix: 'منحنى التنفيذ والأداء',
      highlightLabel: 'المؤشر:',
      metrics: {
        all: 'كافة المؤشرات',
        reach: 'الوصول للجمهور',
        conversions: 'التحويلات والمبيعات'
      },
      chartLegend: {
        reach: 'الوصول للجمهور (بالآلاف)',
        conversions: 'التحويلات المباشرة'
      },
      tooltip: {
        reachLabel: 'الوصول الموثق للجمهور:',
        conversionsLabel: 'التحويلات المباشرة:',
        cpaLabel: 'تكلفة استقطاب العميل (CPA):',
        revenueLiftLabel: 'النمو التراكمي للإيرادات:',
        unitPeople: 'شخص',
        unitLeads: 'طلب / عميل محتمل',
        unitOmr: 'ر.ع'
      },
      timeline: {
        m1: { stage: 'خط الأساس والتدقيق' },
        m2: { stage: 'تهيئة السرعة والخرائط' },
        m3: { stage: 'إطلاق الإعلانات الثنائية' },
        m4: { stage: 'بوت أتمتة الواتساب' },
        m5: { stage: 'محرك إعادة الاستهداف' },
        m6: { stage: 'الريادة السوقية' }
      },
      highlights: {
        retail: {
          reach: 'الوصول الشهري',
          conversions: 'التحويلات المباشرة',
          cpa: 'تكلفة استقطاب العميل',
          rev: 'نمو الإيرادات'
        },
        ecommerce: {
          reach: 'وصول المتسوقين',
          conversions: 'الطلبات الشهرية',
          cpa: 'تكلفة الطلب الواحد',
          rev: 'مضاعف عائد الإعلانات ROAS'
        },
        b2b: {
          reach: 'استفسارات الشركات',
          conversions: 'نسبة الفوز بالعقود',
          cpa: 'تكلفة الصفقة المؤهلة',
          rev: 'حجم الصفقات التراكمي'
        }
      }
    },
    successStories: {
      badge: 'تحولات حقيقية موثقة لعملائنا',
      title: 'نتائج واقعية في مسقط وسلطنة عمان',
      subtitle: 'اكتشف كيف حققت الشركات والمتاجر العمانية نمواً ملموساً عبر بنية الحلول الرقمية وأتمتة ERP المتطورة.',
      ratingText: 'تقييم ٥.٠ موثق',
      ratingSub: 'عبر شركات ومؤسسات عمان',
      filters: {
        all: 'كافة دراسات الحالة',
        erp: 'أتمتة الأعمال وERP',
        ads: 'الحملات والإعلانات الممولة',
        seo: 'الخرائط والسيو المحلي',
        web: 'المواقع والتجارة الإلكترونية'
      },
      verifiedTag: 'تحول رقمي موثق لمؤسسة عمانية',
      carousel: {
        touchHint: 'اسحب لليمين/اليسار أو استخدم الأسهم لاستعراض تجارب الشركات العمانية',
        prevBtn: 'التقييم السابق',
        nextBtn: 'التقييم التالي',
        pause: 'إيقاف التشغيل التلقائي',
        play: 'استئناف التشغيل التلقائي',
        slideCount: 'شهادة العميل',
        viewGrid: 'عرض الشبكة الكامل',
        viewCarousel: 'سلايدر تفاعلي باللمس',
        askAboutProject: 'استفسر عن حلول مماثلة لمشروعك',
        verifiedClient: 'مؤسسة عمانية موثقة'
      },
      ctaBanner: {
        badge: 'هل أنت مستعد لقصة نجاحك القادمة؟',
        title: 'دعنا نبني محرك النمو الرقمي لمؤسستك',
        subtitle: 'احصل على تقرير تدقيق تقني واستشارة مجانية مخصصة لواقع السوق في سلطنة عمان.',
        button: 'ناقش مشروعك مباشرة عبر واتساب'
      },
      stories: {
        alyarmook: {
          client: 'فريق العمليات وتوزيع B2B',
          clientTitle: 'قسم المبيعات التجارية واللوجستيات',
          company: 'شركة اليرموك للتجارة الحديثة ش.م.م',
          industry: 'تجارة الجملة والتوزيع المؤسسي',
          location: 'المعبيلة ومسقط، سلطنة عمان',
          categoryLabel: 'رقمنة مسار العمل ونظام ERP',
          quote: 'قام معروف برقمنة كامل مسار مبيعاتنا الميدانية وإدارة المخزون. الانتقال من الفواتير الورقية إلى مزامنة AppSheet الفورية ضاعف سرعة التوصيل بين فروع مسقط وأنهى التأخير في الفواتير تماماً.',
          res1: { label: 'تدفق مبيعات B2B', value: '+٣٤٠٪', detail: 'سرعة أعلى في تلبية الطلبات بين الفروع' },
          res2: { label: 'نظام رقمي بالكامل', value: '١٠٠٪', detail: 'القضاء على المعاملات الورقية اليدوية' },
          res3: { label: 'مزامنة الفروع', value: '٤ مراكز', detail: 'قاعدة بيانات مخزون حية وموحدة' },
          tags: ['نظام AppSheet CRM', 'إدارة الفروع المتعددة', 'أتمتة المبيعات الميدانية', 'مركز المعبيلة']
        },
        almaha: {
          client: 'طارق البلوشي',
          clientTitle: 'المؤسس والمدير التنفيذي',
          company: 'حلويات المها الفاخرة',
          industry: 'التجزئة الراقية والضيافة',
          location: 'السيب ومسقط، سلطنة عمان',
          categoryLabel: 'مسار إعلانات ميتا وتيك توك',
          quote: 'منحتنا الحملات الثنائية (عربي/إنجليزي) وأتمتة مسارات الواتساب وصولاً فورياً للعملاء المهتمين في مسقط. شهدنا قفزة سريعة في طلبات عطلة نهاية الأسبوع وتوزيعات الهدايا المؤسسية.',
          res1: { label: 'العائد على الإنفاق ROAS', value: '٤.٨x', detail: 'حملات ميتا ذات تحويل عالي في مسقط' },
          res2: { label: 'تحويلات الواتساب', value: '٩٢٪', detail: 'معدل إتمام الطلبات المباشرة بسلاسة' },
          res3: { label: 'زيارات المتجر الفعلية', value: '+١٨٠٪', detail: 'إقبال مباشر من إعلانات الفيديو على إنستغرام' },
          tags: ['حملات ثنائية اللغة', 'توجيه واتساب CRM', 'إعلانات تيك توك', 'استهداف مسقط']
        },
        muscatAuto: {
          client: 'راشد الحارثي',
          clientTitle: 'الشريك الإداري',
          company: 'مركز مسقط بريسيجن للعناية بالسيارات',
          industry: 'خدمات السيارات الفاخرة',
          location: 'المعبيلة الصناعية، سلطنة عمان',
          categoryLabel: 'خرائط جوجل والسيو المحلي',
          quote: 'انتقل ملفنا في خرائط جوجل من الصفحة الثالثة إلى المركز الأول في المعبيلة خلال ٤٥ يوماً. نستقبل الآن أكثر من ٦٠٪ من نقرات البحث المحلي وأكثر من ١٥ حجزاً مؤكداً يومياً.',
          res1: { label: 'تصدر خرائط جوجل', value: 'المركز الأول', detail: 'أعلى ٣ مراكز لكافة كلمات البحث بمسقط' },
          res2: { label: 'الاتصالات والاستفسارات', value: '+٢٦٠٪', detail: 'اتصالات مباشرة عالية الجدية عبر الخرائط' },
          res3: { label: 'سرعة الاستجابة', value: '<٣٠ دقيقة', detail: 'استقبال آلي للعملاء عبر الواتساب' },
          tags: ['حزمة خرائط جوجل الأولى', 'تطابق بيانات النشاط NAP', 'نظام تسريع التقييمات', 'سيو محلي']
        },
        naseem: {
          client: 'فرحان أحمد',
          clientTitle: 'المدير العام',
          company: 'متاجر نسيم الخليج',
          industry: 'المستلزمات المنزلية والتجارة الإلكترونية',
          location: 'مسقط وصلالة، سلطنة عمان',
          categoryLabel: 'أنظمة الويب والمتاجر الإلكترونية',
          quote: 'قدم لنا ماروف إيدج متجراً إلكترونياً ثنائي اللغة فائق السرعة مع بنية برمجية تربط مستودعاتنا بالكتالوج الإلكتروني مباشرة. كود برمجي نظيف وأداء فائق.',
          res1: { label: 'نمو المبيعات الرقمية', value: '+١٤٠٪', detail: 'زيادة الإيرادات الرقمية ربع السنوية' },
          res2: { label: 'سرعة تحميل الموقع', value: '٠.٨ ثانية', detail: 'بنية استثنائية متوافقة مع الهواتف' },
          res3: { label: 'كتالوج ثنائي اللغة', value: '١٠٠٪', detail: 'تجربة مستخدم أصلية بالعربية والإنجليزية' },
          tags: ['متجر ويب مخصص', 'تحسين السرعة الفائقة', 'خطوط عربية احترافية', 'مزامنة المستودعات']
        },
        omanElite: {
          client: 'م. سالم المعمري',
          clientTitle: 'الرئيس التنفيذي',
          company: 'النخبة العمانية للمستلزمات الصناعية',
          industry: 'المستلزمات الهندسية والتوريد المؤسسي',
          location: 'منطقة روي التجارية، مسقط',
          categoryLabel: 'استراتيجيات B2B واستقطاب الصفقات',
          quote: 'تطابقت استراتيجية لينكدإن والوصول للشركات بدقة مع آليات الشراء والمناقصات في عمان. أبرمنا ٨ عقود توريد سنوية كبرى في أقل من ٦ أشهر.',
          res1: { label: 'عقود الشركات الموقعة', value: '٨ عقود', detail: 'اتفاقيات توريد سنوية عالية القيمة' },
          res2: { label: 'تكلفة استقطاب الصفقة', value: '-٤٥٪', detail: 'استهداف فائق الدقة لصناع القرار' },
          res3: { label: 'سرعة الرد على المناقصات', value: 'ساعة واحدة', detail: 'مسار آلي للرد على طلبات التسعير RFQ' },
          tags: ['إعلانات لينكدإن B2B', 'مسار الصفقات الكبرى', 'إدارة علاقات العملاء CRM', 'منطقة روي']
        },
        zahrat: {
          client: 'مريم اللواتية',
          clientTitle: 'المؤسسة والمديرة الإبداعية',
          company: 'لاونج ومقهى زهرة الشرق',
          industry: 'المطاعم والضيافة وأسلوب الحياة',
          location: 'الخوير، مسقط، سلطنة عمان',
          categoryLabel: 'فيديو ثلاثي الأبعاد وهوية بصرية',
          quote: 'أعادت مقاطع الفيديو ثلاثية الأبعاد المدعومة بالذكاء الاصطناعي صياغة انطباع رواد المكان. أصبحت حجوزات عطلة نهاية الأسبوع ممتلئة بالكامل لأسبوعين أو ثلاثة مقدماً عبر واتساب.',
          res1: { label: 'مشاهدات الفيديو', value: '+١٢٠ ألف', detail: 'مشاهدات موثقة لريلز في مسقط' },
          res2: { label: 'نسبة إشغال الحجوزات', value: '١٠٠٪', detail: 'حجوزات ممتلئة بالكامل في نهاية الأسبوع' },
          res3: { label: 'محادثات الواتساب المباشرة', value: '+٣١٠٪', detail: 'قفزة في طلبات الحجز الفورية' },
          tags: ['تصميم جرافيك ثلاثي الأبعاد', 'توليد فيديو بالذكاء الاصطناعي', 'إعلانات ريلز في مسقط', 'الخوير']
        }
      }
    },
    videoLab: {
      badge: 'مختبر الذكاء الاصطناعي',
      title: 'حوّل صور نشاطك إلى فيديو حيوي',
      subtitle: 'اختبر مستقبل التسويق المرئي مع نموذج Veo 3.1 AI. ارفع صورة متجرك أو نشاطك التجاري وسنقوم بتوليد إعلان فيديو سينمائي خلال ثوانٍ.',
      feature1: 'دقة محسنة 720p',
      feature2: 'حركة كاميرا سينمائية ذكية',
      keyRequiredTitle: 'مطلوب مفتاح Veo API',
      selectKeyBtn: 'تفعيل المفتاح',
      dropImage: 'اسحب صورة متجرك لتحريكها',
      selectSourceBtn: 'اختر الصورة',
      renderVideoBtn: 'توليد الفيديو',
      changeImageBtn: 'تغيير الصورة',
      resetLabBtn: 'إعادة ضبط المختبر',
      initEngine: 'جاري تهيئة محرك Veo...',
      uploadingScene: 'جاري رفع المشهد للمعالجة...',
      analyzingFrames: 'تحليل الإطارات وتفاصيل المشهد...',
      renderingTextures: 'رندرة الإضاءة والتحريك...',
      exportingVideo: 'جاري تصدير الفيديو النهائي...',
      readyStatus: 'جاهز!',
      keyError: 'يرجى اختيار مفتاح Veo API لتوليد مقاطع الفيديو.'
    },
    contactForm: {
      badge: 'طلب استشارة مخصصة',
      title: 'طلب عرض أسعار واستشارة فنية',
      subtitle: 'تفضل التواصل عبر البريد الإلكتروني أو طلب عرض رسمي بدلاً من واتساب؟ سجّل بياناتك وسيتواصل معك فريقنا التقني في مسقط خلال ساعتي عمل.',
      altToWhatsapp: 'بديل رسمي ومباشر لمراسلات واتساب',
      orContactWhatsapp: 'هل تحتاج إلى استجابة فورية؟ تواصل مباشرة عبر واتساب',
      fields: {
        name: {
          label: 'الاسم الكامل / اسم المنشأة',
          placeholder: 'مثال: م. سالم المعمري (شركة الواحة للتجارة)',
          error: 'يرجى إدخال اسمك أو اسم المؤسسة (حرفين على الأقل)'
        },
        email: {
          label: 'البريد الإلكتروني للعمل',
          placeholder: 'name@company.om',
          error: 'يرجى إدخال بريد إلكتروني صحيح'
        },
        service: {
          label: 'الخدمة أو الحل المطلوب',
          placeholder: 'اختر نوع الخدمة...',
          error: 'يرجى تحديد الخدمة الرئيسية المطلوبة لمشروعك',
          options: {
            web: 'تطبيقات الويب والمواقع المخصصة فائقة السرعة',
            ads: 'إدارة الحملات الإعلانية (ميتا وجوجل)',
            seo: 'سيو محلي وتصدر حزمة خرائط جوجل',
            branding: 'تصميم ثلاثي الأبعاد وهوية بصرية سينمائية',
            erp: 'أتمتة الأعمال ونظام AppSheet ERP',
            ai: 'إنتاج إعلانات الفيديو بالذكاء الاصطناعي'
          }
        },
        phone: {
          label: 'رقم الهاتف (اختياري)',
          placeholder: '+968 9652 2902',
          hint: 'للاتصال ذي الأولوية أو إشعار الرسائل النصية'
        },
        message: {
          label: 'نبذة عن المشروع أو الأهداف (اختياري)',
          placeholder: 'صف باختصار التحدي الحالي، الميزانية، أو الإطار الزمني المتوقع...'
        }
      },
      submitBtn: 'إرسال طلب الاستشارة',
      submitting: 'جاري تسجيل الطلب...',
      successTitle: 'تم استلام طلبك بنجاح!',
      successMessage: 'شكراً لتواصلك. تم حفظ بيانات طلبك في نظامنا وسيقوم خبراؤنا في مسقط بمراجعة التفاصيل والتواصل معك سريعاً.',
      responseTime: 'متوسط وقت الاستجابة: أقل من ساعتين (الأحد – الخميس)',
      submitAnotherBtn: 'إرسال طلب استشارة آخر',
      capturedBadge: 'تفاصيل الطلب المسجلة',
      privacyNote: 'بياناتك مشفرة وتُستخدم حصرياً لتقييم متطلبات المشروع وتقديم الاستشارة.',
      savedStateBadge: 'محفوظ في حالة المكون محلياً'
    },
    footer: {
      copyright: '© 2026 ماروف إيدج بروميديا • طاقة عالية • احترافية • ثقة',
      address: 'المعبيلة الصناعية، مسقط، سلطنة عمان',
      privacy: 'الخصوصية',
      terms: 'الشروط والأحكام',
      contactSupport: 'الدعم والتواصل'
    }
  }
};
