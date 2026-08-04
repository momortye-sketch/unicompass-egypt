/* ============================================================
   UniCompass Egypt — App Logic
   Tab switching · Search · Compare · Modals · Animations
   ============================================================ */

// ── University Data ───────────────────────────────────────────
const universities = window.universitiesDatabase || [];

// ── Majors Data ───────────────────────────────────────────────
const majors = [
    { name: "Computer Science", name_ar: "علوم الحاسب", icon: "💻", color: "#E11D48" },
    { name: "Artificial Intelligence", name_ar: "الذكاء الاصطناعي", icon: "🤖", color: "#99582a" },
    { name: "Industrial Engineering", name_ar: "هندسة صناعية", icon: "🏭", color: "#bb9457" },
    { name: "Business Administration", name_ar: "إدارة أعمال", icon: "📊", color: "#ffe6a7" },
    { name: "Pharmacy", name_ar: "صيدلة", icon: "💊", color: "#E11D48" },
    { name: "Architectural Engineering", name_ar: "هندسة معمارية", icon: "🏗️", color: "#99582a" },
    { name: "Mechatronics Engineering", name_ar: "هندسة الميكاترونكس", icon: "⚙️", color: "#bb9457" },
    { name: "Economics", name_ar: "اقتصاد", icon: "📈", color: "#ffe6a7" },
    { name: "Medicine", name_ar: "طب بشري", icon: "🩺", color: "#E11D48" },
    { name: "Dentistry", name_ar: "طب أسنان", icon: "🦷", color: "#99582a" },
    { name: "Law", name_ar: "حقوق", icon: "⚖️", color: "#bb9457" },
    { name: "Political Science", name_ar: "علوم سياسية", icon: "🏛️", color: "#ffe6a7" },
    { name: "Journalism", name_ar: "صحافة", icon: "📰", color: "#E11D48" },
    { name: "Graphic Design", name_ar: "تصميم جرافيك", icon: "🎨", color: "#99582a" },
    { name: "Biotechnology", name_ar: "تكنولوجيا حيوية", icon: "🧬", color: "#bb9457" },
    { name: "Nanotechnology", name_ar: "تكنولوجيا النانو", icon: "🔬", color: "#ffe6a7" },
    { name: "Psychology", name_ar: "علم نفس", icon: "🧠", color: "#E11D48" },
    { name: "Mechanical Engineering", name_ar: "هندسة ميكانيكية", icon: "🔧", color: "#99582a" },
    { name: "Media Engineering", name_ar: "هندسة الإعلام", icon: "🎬", color: "#bb9457" },
];

// ── News Data ─────────────────────────────────────────────────
const newsItems = [
    {
        id: 1,
        title: "Nile University Opens State-of-the-Art AI Research Center",
        title_ar: "جامعة النيل تفتتح مركزاً متطوراً لأبحاث الذكاء الاصطناعي",
        excerpt: "The new center will focus on machine learning, natural language processing, and robotics, aiming to position Egypt as a regional AI hub.",
        excerpt_ar: "سيركز المركز الجديد على تعلم الآلة ومعالجة اللغات الطبيعية والروبوتات، بهدف جعل مصر مركزاً إقليمياً للذكاء الاصطناعي.",
        date: "July 12, 2026",
        date_ar: "12 يوليو 2026",
        category: "Research",
        category_ar: "بحث علمي",
        emoji: "🤖",
        university: "Nile University",
        university_ar: "جامعة النيل",
        gradient: "linear-gradient(135deg, #E11D48, #99582a)",
        categoryColor: "rgba(187, 107, 0, 0.2)",
        categoryText: "var(--accent-sage)"
    },
    {
        id: 2,
        title: "AUC Announces Full Scholarship Program for 2027 Intake",
        title_ar: "الجامعة الأمريكية تعلن عن برنامج منح دراسية كاملة لعام 2027",
        excerpt: "The American University in Cairo will offer 50 full-ride scholarships to exceptional Egyptian students from public schools across all governorates.",
        excerpt_ar: "ستقدم الجامعة الأمريكية بالقاهرة 50 منحة دراسية كاملة للطلاب المصريين المتفوقين من المدارس الحكومية في جميع المحافظات.",
        date: "July 8, 2026",
        date_ar: "8 يوليو 2026",
        category: "Scholarships",
        category_ar: "منح دراسية",
        emoji: "🎓",
        university: "AUC",
        university_ar: "الجامعة الأمريكية بالقاهرة",
        gradient: "linear-gradient(135deg, #bb9457, #ffe6a7)",
        categoryColor: "rgba(105, 5, 0, 0.2)",
        categoryText: "var(--accent-sand)"
    },
    {
        id: 3,
        title: "GUC Partners with TU Munich for Dual-Degree Engineering Program",
        title_ar: "الجامعة الألمانية تتعاون مع جامعة ميونخ لبرنامج هندسة مزدوج الدرجة",
        excerpt: "Students in the new program will spend two years in Cairo and two in Munich, earning degrees from both universities.",
        excerpt_ar: "سيقضي الطلاب في البرنامج الجديد عامين في القاهرة وعامين في ميونخ، وسيحصلون على شهادات من كلتا الجامعتين.",
        date: "July 3, 2026",
        date_ar: "3 يوليو 2026",
        category: "Programs",
        category_ar: "برامج",
        emoji: "🇩🇪",
        university: "GUC",
        university_ar: "الجامعة الألمانية بالقاهرة",
        gradient: "linear-gradient(135deg, #99582a, #bb9457)",
        categoryColor: "rgba(147, 75, 0, 0.2)",
        categoryText: "var(--accent-terracotta)"
    },
    {
        id: 4,
        title: "Cairo University Medical School Ranks Among Top 200 Globally",
        title_ar: "كلية الطب بجامعة القاهرة تصنف ضمن أفضل 200 كلية عالمياً",
        excerpt: "The prestigious Faculty of Medicine has climbed 45 spots in the latest QS World University Rankings, reflecting ongoing research excellence.",
        excerpt_ar: "تقدمت كلية الطب العريقة 45 مركزاً في أحدث تصنيفات QS العالمية، مما يعكس التميز البحثي المستمر.",
        date: "June 28, 2026",
        date_ar: "28 يونيو 2026",
        category: "Rankings",
        category_ar: "تصنيفات",
        emoji: "🏆",
        university: "Cairo University",
        university_ar: "جامعة القاهرة",
        gradient: "linear-gradient(135deg, #E11D48, #bb9457)",
        categoryColor: "rgba(69, 33, 3, 0.2)",
        categoryText: "var(--accent-warm-rose)"
    },
    {
        id: 5,
        title: "BUE Launches Egypt's First Cybersecurity Bachelor's Degree",
        title_ar: "الجامعة البريطانية تطلق أول بكالوريوس أمن سيبراني في مصر",
        excerpt: "The British University in Egypt introduces a UK-validated cybersecurity program in partnership with London South Bank University.",
        excerpt_ar: "طرحت الجامعة البريطانية في مصر برنامج أمن سيبراني معتمد من المملكة المتحدة بالتعاون مع جامعة لندن ساوث بانك.",
        date: "June 22, 2026",
        date_ar: "22 يونيو 2026",
        category: "Programs",
        category_ar: "برامج",
        emoji: "🔐",
        university: "BUE",
        university_ar: "الجامعة البريطانية",
        gradient: "linear-gradient(135deg, #ffe6a7, #E11D48)",
        categoryColor: "rgba(147, 75, 0, 0.2)",
        categoryText: "var(--accent-terracotta)"
    },
    {
        id: 6,
        title: "Ain Shams University Inaugurates Smart Campus Initiative",
        title_ar: "جامعة عين شمس تدشن مبادرة الحرم الجامعي الذكي",
        excerpt: "A LE 500M digital transformation project will bring AI-powered services, smart classrooms, and a fully digital library system to the campus.",
        excerpt_ar: "مشروع تحول رقمي بقيمة 500 مليون جنيه سيجلب خدمات مدعومة بالذكاء الاصطناعي وفصولاً ذكية ونظام مكتبة رقمي بالكامل للحرم الجامعي.",
        date: "June 15, 2026",
        date_ar: "15 يونيو 2026",
        category: "Campus",
        category_ar: "حرم جامعي",
        emoji: "🏫",
        university: "Ain Shams University",
        university_ar: "جامعة عين شمس",
        gradient: "linear-gradient(135deg, #E11D48, #99582a)",
        categoryColor: "rgba(187, 107, 0, 0.2)",
        categoryText: "var(--accent-sage)"
    }
];

let currentLanguage = localStorage.getItem('unicompass_lang') || 'en';

// ── Translations Dictionary ───────────────────────────────────
const translations = {
    "Home": "الرئيسية",
    "Universities": "الجامعات",
    "Compare": "مقارنة",
    "Majors": "التخصصات",
    "Dashboard": "مساحتي",
    "About": "عن المنصة",
    "UniCompass": "دليل الجامعات",
    "Egypt": "مصر",
    "Egypt's clearest university guide": "أوضح دليل للجامعات في مصر",
    "Find the right university.": "ابحث عن الجامعة المناسبة.",
    "Without the noise.": "بدون أي تشتيت.",
    "Compare Egyptian universities side-by-side.": "قارن بين الجامعات المصرية جنباً إلى جنب.",
    "Search": "ابحث",
    "Browse all universities": "تصفح جميع الجامعات",
    "Explore majors": "استكشف التخصصات",
    "Cities": "المدن",
    "Education Models": "النماذج التعليمية",
    "Find Your Perfect University Match": "ابحث عن جامعتك المثالية",
    "Answer three quick questions to see your percentage match scores.": "أجب على 3 أسئلة سريعة لمعرفة نسبة تطابقك.",
    "Latest Updates": "آخر التحديثات",
    "University News": "أخبار الجامعات",
    "Stay informed with the latest announcements and opportunities": "ابق مطلعاً على أحدث الإعلانات والفرص",
    "Location": "الموقع",
    "Explore by City": "استكشف بالمدينة",
    "Find the perfect university hub for your lifestyle": "ابحث عن الجامعة المثالية لأسلوب حياتك",
    "New Cairo": "القاهرة الجديدة",
    "The modern hub of premium international universities.": "المركز الحديث للجامعات الدولية المتميزة.",
    "View Universities": "عرض الجامعات",
    "Sheikh Zayed": "الشيخ زايد",
    "Dynamic, vibrant, and packed with student life.": "حيوية، نابضة بالحياة، ومليئة بالأنشطة الطلابية.",
    "AI Suggestions": "اقتراحات الذكاء الاصطناعي",
    "Recommended For You": "موصى به لك",
    "Curated matches based on your bookmarks and browsing": "توصيات مخصصة بناءً على إشاراتك المرجعية وتصفحك",
    "By program": "حسب البرنامج",
    "Browse by major": "تصفح حسب التخصص",
    "Start from what you want to study — see every university that offers it.": "ابدأ مما تريد دراسته - شاهد كل جامعة تقدم هذا التخصص.",
    "Why UniCompass": "لماذا تختارنا",
    "Built to help you decide, not just to list.": "صُمم لمساعدتك على اتخاذ القرار، وليس مجرد قوائم.",
    "Organized information": "معلومات منظمة",
    "Every university profile follows the same structure so you can actually compare them.": "كل ملف جامعة يتبع نفس الهيكل حتى تتمكن من مقارنتها بالفعل.",
    "Trustworthy overviews": "نظرات عامة موثوقة",
    "Neutral summaries of what each university is genuinely known for — no marketing fluff.": "ملخصات محايدة لما تشتهر به كل جامعة - بدون أي دعاية.",
    "Real side-by-side compare": "مقارنة حقيقية جنباً إلى جنب",
    "Put universities next to each other on the criteria that matter to students in Egypt.": "ضع الجامعات بجوار بعضها بناءً على المعايير التي تهم الطلاب في مصر.",
    "Your university decision deserves clarity.": "قرارك الجامعي يستحق الوضوح.",
    "Start exploring the universities that fit your goals, interests, and budget.": "ابدأ في استكشاف الجامعات التي تناسب أهدافك واهتماماتك وميزانيتك.",
    "Explore universities": "استكشف الجامعات",
    "All Universities": "جميع الجامعات",
    "Browse and discover Egyptian universities. Filter by model, type, city — or search by name.": "تصفح واكتشف الجامعات المصرية. صفي حسب النموذج، النوع، المدينة - أو ابحث بالاسم.",
    "Sort": "ترتيب",
    "Default": "الافتراضي",
    "Name A → Z": "الاسم أ ← ي",
    "Name Z → A": "الاسم ي ← أ",
    "Oldest first": "الأقدم أولاً",
    "Newest first": "الأحدث أولاً",
    "Tuition: Low → High": "المصروفات: من الأقل للأعلى",
    "Tuition: High → Low": "المصروفات: من الأعلى للأقل",
    "Education Model": "النموذج التعليمي",
    "American": "أمريكي",
    "German": "ألماني",
    "British": "بريطاني",
    "Egyptian": "مصري",
    "Type": "النوع",
    "Private": "خاصة",
    "Public": "حكومية",
    "City": "المدينة",
    "Cairo": "القاهرة",
    "Giza": "الجيزة",
    "Tuition Budget (EGP/year)": "ميزانية المصروفات (ج.م/السنة)",
    "Any": "أي",
    "Clear all filters": "مسح جميع الفلاتر",
    "No universities found": "لم يتم العثور على جامعات",
    "Try adjusting your search or filters.": "حاول تعديل بحثك أو فلاترك.",
    "Reset all filters": "إعادة ضبط الفلاتر",
    "Compare Universities": "مقارنة الجامعات",
    "Select up to 3 universities to compare side-by-side on what matters most.": "اختر حتى 3 جامعات للمقارنة جنباً إلى جنب.",
    "Select universities to compare": "اختر جامعات للمقارنة",
    "Choose 2 or 3 universities above to see a detailed side-by-side comparison.": "اختر 2 أو 3 جامعات أعلاه لرؤية مقارنة مفصلة.",
    "Application Dashboard": "مساحة المتابعة",
    "Track your saved universities and organize your application journey.": "تتبع جامعاتك المحفوظة ونظم رحلة التقديم.",
    "Shortlisted": "القائمة المختصرة",
    "Applied": "تم التقديم",
    "Accepted": "مقبول",
    "About UniCompass": "عن المنصة",
    "The most useful guide for Egyptian students choosing a university.": "الدليل الأكثر فائدة للطلاب المصريين في اختيار الجامعة.",
    "Our Mission": "مهمتنا",
    "UniCompass Egypt was built to bring clarity to one of the most important decisions in a student's life: choosing the right university. We believe every student deserves access to organized, trustworthy, and comparable information — free from marketing noise.": "بُنيت المنصة لإضفاء الوضوح على أحد أهم القرارات في حياة الطالب: اختيار الجامعة. نؤمن بأن كل طالب يستحق الوصول لمعلومات منظمة، موثوقة، وقابلة للمقارنة - خالية من الدعاية.",
    "What We Do": "ماذا نفعل",
    "We compile and structure information about Egyptian universities into standardized profiles that are easy to read, compare, and act on. From tuition to teaching models, strengths to student life — everything follows the same format.": "نقوم بجمع وهيكلة المعلومات عن الجامعات في ملفات قياسية يسهل قراءتها، مقارنتها، واتخاذ قرار بناءً عليها. من المصروفات لنماذج التدريس ونقاط القوة لحياة الطالب - كل شيء يتبع نفس التنسيق.",
    "Who It's For": "لمن هذه المنصة",
    "High school students choosing their first university. Transfer students exploring options. Parents looking for reliable information. Anyone navigating Egypt's higher education landscape.": "طلاب الثانوية، الطلاب المحولون، الآباء الباحثون عن معلومات موثوقة. أي شخص يتنقل في مشهد التعليم العالي في مصر.",
    "Our Values": "قيمنا",
    "Neutrality — we don't promote any university. Clarity — information should be easy to find and understand. Honesty — we present what institutions are genuinely known for.": "الحيادية - لا نروج لأي جامعة. الوضوح - المعلومات يسهل العثور عليها وفهمها. المصداقية - نقدم ما تشتهر به المؤسسات حقاً.",
    "Disclaimer": "تنويه",
    "Information is compiled from public sources. Always verify details with the university's official website before applying. UniCompass is an independent informational resource and is not affiliated with any university.": "المعلومات مجمعة من مصادر عامة. تحقق دائماً من التفاصيل عبر موقع الجامعة الرسمي. المنصة مورد معلومات مستقل وغير تابع لأي جامعة.",
    "Cost & ROI Calculator": "حاسبة التكلفة والعائد",
    "Base Tuition (Per Year)": "المصروفات الأساسية (سنوياً)",
    "Years of Study:": "سنوات الدراسة:",
    "Years": "سنوات",
    "Accommodation & Living:": "السكن والمعيشة:",
    "Books & Materials:": "الكتب والمواد:",
    "Estimated Total Investment": "إجمالي الاستثمار المقدر",
    "Compare Now": "قارن الآن",
    "Clear": "مسح",
    "Read more": "اقرأ المزيد",
    "Explore": "استكشف",
    "Resources": "الموارد",
    "Student Guide": "دليل الطالب",
    "FAQ": "الأسئلة الشائعة",
    "Contact": "تواصل معنا"
};

function toggleLanguage() {
    const newLang = currentLanguage === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('unicompass_lang', lang);
    document.documentElement.lang = lang;
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update language toggle button text
    const langToggleBtn = document.querySelector('.lang-toggle .lang-text');
    if(langToggleBtn) {
        langToggleBtn.textContent = lang === 'en' ? 'عربي' : 'EN';
    }

    // Translate search placeholder manually
    const searchInput = document.getElementById('searchInput');
    if(searchInput) {
        searchInput.placeholder = lang === 'en' 
            ? "Search universities, cities, or majors..." 
            : "ابحث عن الجامعات، المدن، أو التخصصات...";
    }

    // Traverse DOM to update text nodes
    translateDOMNodes(document.body, lang);

    // Re-render all dynamic content
    renderAllUniversities();
    renderCompareSelector();
    renderMajorsGrid();
    renderNews();
    renderRecommendations();
    renderKanban();
    
    // Trigger scroll animations to reveal new content
    setTimeout(triggerScrollAnimations, 100);

    // Recalculate nav indicator position for new direction
    setTimeout(updateNavIndicator, 150);
}

function translateDOMNodes(node, lang) {
    // We only care about text nodes inside elements that have text
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null, false);
    let textNode;
    const nodesToUpdate = [];
    while(textNode = walk.nextNode()) {
        nodesToUpdate.push(textNode);
    }
    
    nodesToUpdate.forEach(n => {
        let text = n.nodeValue.trim();
        if(!text) return;
        
        // Exclude script, style, SVG tags
        if(n.parentElement && ['SCRIPT', 'STYLE', 'SVG'].includes(n.parentElement.tagName)) return;
        if(n.parentElement && n.parentElement.closest('.uni-grid, .news-grid, .majors-grid, .kanban-board, .compare-grid, .modal')) return; // Skip dynamically rendered content as it's handled by re-rendering

        if(lang === 'ar') {
            // Check if full string exists in dict
            if(translations[text]) {
                if(!n.parentElement.dataset.origText) {
                    n.parentElement.dataset.origText = text;
                }
                n.nodeValue = n.nodeValue.replace(text, translations[text]);
            }
        } else {
            // Restore English
            const orig = n.parentElement.dataset.origText;
            if(orig && translations[orig]) {
                const currentAr = translations[orig];
                n.nodeValue = n.nodeValue.replace(currentAr, orig);
            }
        }
    });
}

function getLangField(obj, fieldName) {
    if (currentLanguage === 'ar' && obj[fieldName + '_ar']) {
        return obj[fieldName + '_ar'];
    }
    return obj[fieldName];
}

function getLangArray(obj, fieldName) {
    if (currentLanguage === 'ar' && obj[fieldName + '_ar']) {
        return obj[fieldName + '_ar'];
    }
    return obj[fieldName] || [];
}

// ── State ─────────────────────────────────────────────────────
let currentTab = 'home';
let compareSelected = [];
let activeFilters = { model: [], type: [], city: [] };
let currentSort = 'default';
let priceMin = 0;
let priceMax = 400000;
let bookmarkedUnis = JSON.parse(localStorage.getItem('unicompass_bookmarks') || '[]');

// ── DOM Ready ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLanguage);
    initNavigation();
    initParticles();
    renderNews();
    renderRecommendations();
    renderMajorChips();
    renderAllUniversities();
    renderCompareSelector();

    // Init animations after DOM is fully populated
    initScrollAnimations();
    renderMajorsGrid();
    initSearch();
    initFilters();
    initModal();
    initCounters();
    initNavIndicator();

    initPriceFilter();
    initBackToTop();
    initScrollProgress();
    initCardTilt();
    initRippleEffect();
    initTypewriter();

    // Recommendation suggestion features
    initMatchFinder();
    initCompareDrawer();
    initKanban();

    // Handle hash-based navigation
    if (window.location.hash) {
        const tab = window.location.hash.slice(1);
        if (document.getElementById(tab)) {
            switchTab(tab);
        }
    }
});

// ── Navigation ────────────────────────────────────────────────
function initNavigation() {
    // Nav links click
    document.querySelectorAll('[data-tab]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = el.dataset.tab;
            switchTab(tab);
            // Close mobile menu if open
            document.getElementById('navLinks').classList.remove('open');
            document.getElementById('mobileToggle').classList.remove('open');
        });
    });

    // Mobile toggle
    const mobileToggle = document.getElementById('mobileToggle');
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('open');
        document.getElementById('navLinks').classList.toggle('open');
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function switchTab(tabId) {
    currentTab = tabId;

    // Update panels
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeNavLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
    if (activeNavLink) activeNavLink.classList.add('active');

    // Update indicator
    updateNavIndicator();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-trigger scroll animations for new tab
    setTimeout(() => {
        triggerScrollAnimations();
    }, 100);

    // Update URL hash
    history.replaceState(null, '', `#${tabId}`);
}

// ── Nav Indicator ─────────────────────────────────────────────
function initNavIndicator() {
    updateNavIndicator();
    window.addEventListener('resize', updateNavIndicator);
}

function updateNavIndicator() {
    const indicator = document.getElementById('navIndicator');
    const activeLink = document.querySelector('.nav-link.active');
    if (!activeLink || !indicator) return;

    // Only show indicator on desktop
    if (window.innerWidth <= 900) {
        indicator.style.opacity = '0';
        return;
    }

    const linkRect = activeLink.getBoundingClientRect();
    const navRect = document.getElementById('navLinks').getBoundingClientRect();
    const isRTL = document.body.dir === 'rtl';

    indicator.style.opacity = '1';
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.top = `${activeLink.offsetTop + (activeLink.offsetHeight - 36) / 2}px`;

    if (isRTL) {
        indicator.style.left = 'auto';
        indicator.style.right = `${navRect.right - linkRect.right}px`;
    } else {
        indicator.style.right = 'auto';
        indicator.style.left = `${linkRect.left - navRect.left}px`;
    }
}

// ── Particles ─────────────────────────────────────────────────
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 4}s`;
        particle.style.animationDuration = `${3 + Math.random() * 3}s`;

        const colors = ['#E11D48', '#99582a', '#bb9457', '#ffe6a7'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);
    }
}

// ── Scroll Animations ─────────────────────────────────────────
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, delay);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll, .uni-card, .major-card, .about-card, .feature-card, .news-card').forEach((el, i) => {
        el.dataset.delay = (i % 6) * 80;
        observer.observe(el);
    });
}

function triggerScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, delay);
            }
        });
    }, { threshold: 0.1 });

    const activePanel = document.querySelector('.tab-panel.active');
    if (activePanel) {
        activePanel.querySelectorAll('.animate-on-scroll, .uni-card, .major-card, .about-card, .feature-card, .news-card').forEach((el, i) => {
            el.classList.remove('animate-in');
            el.dataset.delay = (i % 6) * 80;
            observer.observe(el);
        });
    }
}

// ── Counters ──────────────────────────────────────────────────
function initCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ── Render News ───────────────────────────────────────────────
function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    grid.innerHTML = newsItems.map(news => `
        <div class="news-card" data-news-id="${news.id}">
            <div class="news-card-image">
                <div class="news-card-gradient" style="background: ${news.gradient}">
                    <span style="position:relative;z-index:2;font-size:48px;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.3))">${news.emoji}</span>
                </div>
                <span class="news-card-category" style="background:${news.categoryColor};color:${news.categoryText}">${getLangField(news, 'category')}</span>
            </div>
            <div class="news-card-body">
                <div class="news-card-date">📅 ${getLangField(news, 'date')}</div>
                <h3 class="news-card-title">${getLangField(news, 'title')}</h3>
                <p class="news-card-excerpt">${getLangField(news, 'excerpt')}</p>
                <span class="news-card-uni">🏛️ ${getLangField(news, 'university')}</span>
            </div>
        </div>
    `).join('');
}

// ── Render Recommendations ─────────────────────────────────────
function renderRecommendations() {
    const grid = document.getElementById('recommendationsGrid');
    if (!grid) return;

    let recommended = [];

    if (bookmarkedUnis.length > 0) {
        // Collect attributes from bookmarked unis
        const bookmarkedModels = new Set();
        const bookmarkedCities = new Set();
        const bookmarkedTypes = new Set();

        bookmarkedUnis.forEach(id => {
            const uni = universities.find(u => u.id === id);
            if (uni) {
                bookmarkedModels.add(getLangField(uni, 'model'));
                bookmarkedCities.add(getLangField(uni, 'city'));
                bookmarkedTypes.add(getLangField(uni, 'type'));
            }
        });

        // Find universities that share similar attributes but are not bookmarked
        recommended = universities.filter(u => {
            if (bookmarkedUnis.includes(u.id)) return false;
            return bookmarkedModels.has(getLangField(u, 'model')) || bookmarkedCities.has(getLangField(u, 'city')) || bookmarkedTypes.has(getLangField(u, 'type'));
        });

        // Sort by how many attributes match (simple score)
        recommended.sort((a, b) => {
            let scoreA = (bookmarkedModels.has(a.model) ? 1 : 0) + (bookmarkedCities.has(a.city) ? 1 : 0) + (bookmarkedTypes.has(a.type) ? 1 : 0);
            let scoreB = (bookmarkedModels.has(b.model) ? 1 : 0) + (bookmarkedCities.has(b.city) ? 1 : 0) + (bookmarkedTypes.has(b.type) ? 1 : 0);
            return scoreB - scoreA;
        });
    }

    // If no recommendations or no bookmarks, just show top featured
    if (recommended.length === 0) {
        recommended = universities.filter(u => u.featured && !bookmarkedUnis.includes(u.id));
    }

    // If still none, just show some random ones
    if (recommended.length === 0) {
        recommended = universities.filter(u => !bookmarkedUnis.includes(u.id)).slice(0, 3);
    }

    // Take top 3 recommendations
    recommended = recommended.slice(0, 3);

    if (recommended.length > 0) {
        grid.innerHTML = recommended.map(uni => createUniCard(uni)).join('');
        attachCardListeners(grid);
        
        // Staggered entrance animation
        setTimeout(() => {
            grid.querySelectorAll('.uni-card').forEach((card, i) => {
                card.dataset.delay = i * 70;
                setTimeout(() => card.classList.add('animate-in'), i * 70);
            });
        }, 30);
    } else {
        grid.innerHTML = '<p style="text-align:center; color:var(--text-muted); width:100%;">Explore universities to get personalized recommendations.</p>';
    }
}

// ── Render All Universities ───────────────────────────────────
function getFilteredUniversities() {
    let filtered = [...universities];
    const search = document.getElementById('uniSearchInput')?.value?.trim() || '';

    // Apply multi-select filters
    if (activeFilters.model.length > 0) {
        filtered = filtered.filter(u => activeFilters.model.includes(getLangField(u, 'model')));
    }
    if (activeFilters.type.length > 0) {
        filtered = filtered.filter(u => activeFilters.type.includes(getLangField(u, 'type')));
    }
    if (activeFilters.city.length > 0) {
        filtered = filtered.filter(u => activeFilters.city.includes(getLangField(u, 'city')));
    }

    // Apply price filter
    if (priceMin > 0 || priceMax < 400000) {
        filtered = filtered.filter(u => {
            const tuition = parseTuition(getLangField(u, 'tuition'));
            return tuition >= priceMin && tuition <= priceMax;
        });
    }

    // Apply search
    if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(u =>
            getLangField(u, 'name').toLowerCase().includes(q) ||
            u.shortName.toLowerCase().includes(q) ||
            getLangField(u, 'location').toLowerCase().includes(q) ||
            getLangField(u, 'model').toLowerCase().includes(q) ||
            getLangField(u, 'type').toLowerCase().includes(q) ||
            getLangField(u, 'city').toLowerCase().includes(q) ||
            getLangArray(u, 'strengths').some(s => s.toLowerCase().includes(q)) ||
            getLangArray(u, 'majors').some(m => m.toLowerCase().includes(q))
        );
    }

    // Apply sort
    filtered = sortUniversities(filtered, currentSort);

    return filtered;
}

function sortUniversities(list, sortKey) {
    const sorted = [...list];
    switch (sortKey) {
        case 'name-asc':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sorted.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'founded-old':
            sorted.sort((a, b) => a.founded - b.founded);
            break;
        case 'founded-new':
            sorted.sort((a, b) => b.founded - a.founded);
            break;
        case 'tuition-low':
            sorted.sort((a, b) => parseTuition(a.tuition) - parseTuition(b.tuition));
            break;
        case 'tuition-high':
            sorted.sort((a, b) => parseTuition(b.tuition) - parseTuition(a.tuition));
            break;
        default:
            break;
    }
    return sorted;
}

function parseTuition(tuitionStr) {
    // Extract the first number from the tuition string
    const match = tuitionStr.replace(/,/g, '').match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
}

function renderAllUniversities() {
    const grid = document.getElementById('allUnisGrid');
    const noResults = document.getElementById('noResults');
    if (!grid) return;

    const filtered = getFilteredUniversities();

    // Update results counter
    updateResultsCount(filtered.length);
    // Update active filter tags
    updateActiveFilterTags();

    if (filtered.length === 0) {
        // Animate out existing cards, then show no results
        const existingCards = grid.querySelectorAll('.uni-card');
        if (existingCards.length > 0) {
            existingCards.forEach(card => card.classList.add('card-exit'));
            setTimeout(() => {
                grid.innerHTML = '';
                noResults.style.display = 'block';
            }, 250);
        } else {
            grid.innerHTML = '';
            noResults.style.display = 'block';
        }
    } else {
        noResults.style.display = 'none';

        // Animate out, then render new
        const existingCards = grid.querySelectorAll('.uni-card');
        if (existingCards.length > 0) {
            existingCards.forEach(card => card.classList.add('card-exit'));
            setTimeout(() => {
                renderCards(grid, filtered);
            }, 200);
        } else {
            renderCards(grid, filtered);
        }
    }
}

function renderCards(grid, filtered) {
    grid.innerHTML = filtered.map(uni => createUniCard(uni)).join('');
    attachCardListeners(grid);

    // Staggered entrance animation
    setTimeout(() => {
        grid.querySelectorAll('.uni-card').forEach((card, i) => {
            card.dataset.delay = i * 70;
            setTimeout(() => card.classList.add('animate-in'), i * 70);
        });
    }, 30);
}

function updateResultsCount(count) {
    const el = document.getElementById('resultsNumber');
    if (!el) return;
    el.textContent = count;
    el.classList.remove('bounce');
    // Force reflow to restart animation
    void el.offsetWidth;
    el.classList.add('bounce');
}

function updateActiveFilterTags() {
    const container = document.getElementById('activeFilters');
    const clearBtn = document.getElementById('clearFiltersBtn');
    if (!container) return;

    const allFilters = [];
    const emojiMap = {
        'American': '🎓', 'German': '🏛️', 'British': '🏫', 'Egyptian': '🇪🇬',
        'Private': '🔒', 'Public': '🏫', 'Cairo': '🏙️', 'Giza': '🏜️'
    };

    for (const [category, values] of Object.entries(activeFilters)) {
        values.forEach(v => {
            allFilters.push({ category, value: v, emoji: emojiMap[v] || '' });
        });
    }

    const search = document.getElementById('uniSearchInput')?.value?.trim() || '';
    if (search) {
        allFilters.push({ category: 'search', value: `"${search}"`, emoji: '🔍' });
    }

    if (allFilters.length > 0) {
        container.innerHTML = allFilters.map(f => `
            <span class="active-filter-tag" data-category="${f.category}" data-value="${f.value}">
                ${f.emoji} ${f.value}
                <span class="remove-filter" data-category="${f.category}" data-value="${f.value}">✕</span>
            </span>
        `).join('');
        clearBtn.style.display = 'inline-flex';

        // Attach remove listeners
        container.querySelectorAll('.remove-filter').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const cat = btn.dataset.category;
                const val = btn.dataset.value;
                if (cat === 'search') {
                    document.getElementById('uniSearchInput').value = '';
                } else {
                    const idx = activeFilters[cat].indexOf(val);
                    if (idx > -1) activeFilters[cat].splice(idx, 1);
                    // Update the chip UI
                    const chip = document.querySelector(`.filter-chip[data-category="${cat}"][data-value="${val}"]`);
                    if (chip) chip.classList.remove('active');
                }
                renderAllUniversities();
            });
        });
    } else {
        container.innerHTML = '';
        clearBtn.style.display = 'none';
    }
}

function createUniCard(uni) {
    return `
        <div class="uni-card" data-uni-id="${uni.id}" style="--card-accent: ${uni.accentGradient}">
            <div class="uni-card-header">
                <div class="uni-card-model">
                    <span>${uni.modelEmoji}</span>
                    <span>${getLangField(uni, 'model')}</span>
                </div>
                <div class="uni-card-emoji">${uni.emoji}</div>
            </div>
            <h3 class="uni-card-name">${getLangField(uni, 'name')}</h3>
            <div class="uni-card-location">${getLangField(uni, 'location')} · ${getLangField(uni, 'type')}</div>
            <p class="uni-card-desc">${getLangField(uni, 'description')}</p>
            <div class="uni-card-strengths-label">Key Strengths</div>
            <div class="uni-card-strengths">
                ${getLangArray(uni, 'strengths').map(s => `<span class="strength-tag">${s}</span>`).join('')}
            </div>
            <div class="uni-card-faculties">
                <strong>Main faculties:</strong> ${getLangArray(uni, 'faculties').slice(0, 3).map(f => f.split(' ').slice(0, 2).join(' ')).join(' · ')}
            </div>
            <div class="uni-card-footer">
                <button class="view-details-btn" data-uni-id="${uni.id}">
                    View Details
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="uni-card-type">${getLangField(uni, 'type')}</span>
                    <button class="card-compare-btn ${isCompareSelected(uni.id) ? 'selected' : ''}" data-compare-id="${uni.id}" onclick="event.stopPropagation(); toggleCardCompare(${uni.id}, this)" title="Compare university">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 21V13M4 9V3M20 21v-9M12 21V10M12 6V3M8 14h8"/></svg>
                    </button>
                    <button class="bookmark-btn ${isBookmarked(uni.id) ? 'bookmarked' : ''}" data-bookmark-id="${uni.id}" onclick="event.stopPropagation(); toggleBookmark(${uni.id}, this)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked(uni.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function attachCardListeners(container) {
    container.querySelectorAll('.uni-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger on button click (it has its own handler via delegation)
            const uniId = parseInt(card.dataset.uniId);
            openModal(uniId);
        });
    });
}

// ── Major Chips (Home) ────────────────────────────────────────
function renderMajorChips() {
    const container = document.getElementById('majorChips');
    if (!container) return;

    const featured = majors.slice(0, 8);
    container.innerHTML = featured.map(m => `
        <button class="major-chip" data-major="${getLangField(m, 'name')}">
            <span class="chip-icon">${m.icon}</span>
            ${getLangField(m, 'name')}
        </button>
    `).join('') + `<button class="major-chip major-chip-arrow" data-tab="majors">All majors →</button>`;

    container.querySelectorAll('.major-chip[data-major]').forEach(chip => {
        chip.addEventListener('click', () => {
            switchTab('majors');
            setTimeout(() => {
                const majorName = chip.dataset.major;
                const majorCard = document.querySelector(`.major-card[data-major="${majorName}"]`);
                if (majorCard) {
                    majorCard.classList.add('expanded');
                    majorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);
        });
    });
}

// ── Compare ───────────────────────────────────────────────────
function renderCompareSelector() {
    const container = document.getElementById('compareSelector');
    if (!container) return;

    container.innerHTML = universities.map(uni => `
        <button class="compare-uni-btn" data-uni-id="${uni.id}">
            <span class="check-indicator"></span>
            <span>${uni.emoji}</span>
            <span>${uni.shortName}</span>
        </button>
    `).join('');

    container.querySelectorAll('.compare-uni-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const uniId = parseInt(btn.dataset.uniId);
            toggleCompare(uniId, btn);
        });
    });
}

function toggleCompare(uniId, btn) {
    const index = compareSelected.indexOf(uniId);

    if (index > -1) {
        compareSelected.splice(index, 1);
        btn.classList.remove('selected');
    } else {
        if (compareSelected.length >= 3) {
            // Deselect the first one
            const firstId = compareSelected.shift();
            document.querySelector(`.compare-uni-btn[data-uni-id="${firstId}"]`)?.classList.remove('selected');
            document.querySelectorAll(`.card-compare-btn[data-compare-id="${firstId}"]`).forEach(b => b.classList.remove('selected'));
        }
        compareSelected.push(uniId);
        btn.classList.add('selected');
    }

    // Sync all card compare buttons
    document.querySelectorAll(`.card-compare-btn[data-compare-id="${uniId}"]`).forEach(b => {
        if (isCompareSelected(uniId)) {
            b.classList.add('selected');
        } else {
            b.classList.remove('selected');
        }
    });

    updateCompareTable();
    updateCompareDrawer();
}

function updateCompareTable() {
    const wrapper = document.getElementById('compareTableWrapper');
    const empty = document.getElementById('compareEmpty');

    if (compareSelected.length < 2) {
        wrapper.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    wrapper.style.display = 'block';

    const selected = compareSelected.map(id => universities.find(u => u.id === id));
    const rows = [
        { label: 'Education Model', key: 'model' },
        { label: 'Location', key: 'location' },
        { label: 'Type', key: 'type' },
        { label: 'Founded', key: 'founded' },
        { label: 'Tuition', key: 'tuition' },
        { label: 'Students', key: 'students' },
        { label: 'Key Strengths', key: 'strengths', type: 'tags' },
        { label: 'Faculties', key: 'faculties', type: 'list' },
    ];

    wrapper.innerHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Criteria</th>
                    ${selected.map(u => `
                        <th>
                            <div class="compare-uni-header">
                                <span class="emoji">${u.emoji}</span>
                                <span>${u.shortName}</span>
                            </div>
                        </th>
                    `).join('')}
                </tr>
            </thead>
            <tbody>
                ${rows.map(row => `
                    <tr>
                        <td>${row.label}</td>
                        ${selected.map(u => {
                            if (row.type === 'tags') {
                                return `<td><div class="compare-tags">${u[row.key].map(t => `<span class="compare-tag">${t}</span>`).join('')}</div></td>`;
                            } else if (row.type === 'list') {
                                return `<td>${u[row.key].slice(0, 4).join('<br>')}</td>`;
                            } else {
                                return `<td>${u[row.key]}</td>`;
                            }
                        }).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// ── Majors Grid ───────────────────────────────────────────────
function renderMajorsGrid() {
    const grid = document.getElementById('majorsGrid');
    if (!grid) return;

    grid.innerHTML = majors.map(major => {
        const offeringUnis = universities.filter(u => (u.majors || []).includes(major.name));

        return `
            <div class="major-card" data-major="${getLangField(major, 'name')}">
                <div class="major-card-header">
                    <div class="major-card-title">
                        <span class="major-card-icon">${major.icon}</span>
                        <span class="major-card-name">${getLangField(major, 'name')}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                        <span class="major-card-count">${offeringUnis.length} ${offeringUnis.length === 1 ? 'university' : 'universities'}</span>
                        <div class="major-card-toggle">▼</div>
                    </div>
                </div>
                <div class="major-card-body">
                    <div class="major-card-body-inner">
                        ${offeringUnis.map(u => `
                            <div class="major-uni-item" data-uni-id="${u.id}">
                                <div class="major-uni-info">
                                    <span class="major-uni-emoji">${u.emoji}</span>
                                    <div>
                                        <div class="major-uni-name">${getLangField(u, 'name')}</div>
                                        <div class="major-uni-meta">${getLangField(u, 'location')} · ${getLangField(u, 'type')} · ${getLangField(u, 'model')}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Toggle expansion
    grid.querySelectorAll('.major-card-header').forEach(header => {
        header.addEventListener('click', () => {
            const card = header.closest('.major-card');
            card.classList.toggle('expanded');
        });
    });

    // Click university in major
    grid.querySelectorAll('.major-uni-item').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const uniId = parseInt(item.dataset.uniId);
            openModal(uniId);
        });
    });
}

// ── Search ────────────────────────────────────────────────────
function initSearch() {
    // Hero search
    const heroInput = document.getElementById('heroSearchInput');
    const heroResults = document.getElementById('heroSearchResults');
    const heroBtn = document.getElementById('heroSearchBtn');

    if (heroInput) {
        heroInput.addEventListener('input', () => {
            const q = heroInput.value.trim().toLowerCase();
            if (q.length < 2) {
                heroResults.classList.remove('show');
                return;
            }

            const results = [];

            // Search universities
            universities.forEach(u => {
                if (getLangField(u, 'name').toLowerCase().includes(q) || u.shortName.toLowerCase().includes(q)) {
                    results.push({ type: 'uni', ...u });
                }
            });

            // Search majors
            majors.forEach(m => {
                if (getLangField(m, 'name').toLowerCase().includes(q)) {
                    results.push({ type: 'major', name: getLangField(m, 'name'), icon: m.icon });
                }
            });

            if (results.length > 0) {
                heroResults.innerHTML = results.slice(0, 8).map(r => {
                    if (r.type === 'uni') {
                        return `<div class="search-result-item" data-type="uni" data-id="${r.id}">
                            <span class="search-result-emoji">${r.emoji}</span>
                            <div>
                                <div class="search-result-name">${r.name}</div>
                                <div class="search-result-meta">${r.location} · ${r.model}</div>
                            </div>
                        </div>`;
                    } else {
                        return `<div class="search-result-item" data-type="major" data-name="${r.name}">
                            <span class="search-result-emoji">${r.icon}</span>
                            <div>
                                <div class="search-result-name">${r.name}</div>
                                <div class="search-result-meta">Major</div>
                            </div>
                        </div>`;
                    }
                }).join('');
                heroResults.classList.add('show');

                // Click on result
                heroResults.querySelectorAll('.search-result-item').forEach(item => {
                    item.addEventListener('click', () => {
                        if (item.dataset.type === 'uni') {
                            openModal(parseInt(item.dataset.id));
                        } else {
                            switchTab('majors');
                            setTimeout(() => {
                                const majorCard = document.querySelector(`.major-card[data-major="${item.dataset.name}"]`);
                                if (majorCard) {
                                    majorCard.classList.add('expanded');
                                    majorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }
                            }, 300);
                        }
                        heroResults.classList.remove('show');
                        heroInput.value = '';
                    });
                });
            } else {
                heroResults.classList.remove('show');
            }
        });

        heroBtn.addEventListener('click', () => {
            const q = heroInput.value.trim();
            if (q) {
                switchTab('universities');
                setTimeout(() => {
                    document.getElementById('uniSearchInput').value = q;
                    renderAllUniversities();
                }, 300);
            }
        });

        heroInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') heroBtn.click();
        });

        // Close on click outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#heroSearch')) {
                heroResults.classList.remove('show');
            }
        });
    }

    // University page search
    const uniInput = document.getElementById('uniSearchInput');
    if (uniInput) {
        let searchDebounce;
        uniInput.addEventListener('input', () => {
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(() => {
                renderAllUniversities();
            }, 150);
        });
    }

    // Majors page search
    const majorInput = document.getElementById('majorSearchInput');
    if (majorInput) {
        majorInput.addEventListener('input', () => {
            const q = majorInput.value.trim().toLowerCase();
            document.querySelectorAll('.major-card').forEach(card => {
                const name = card.dataset.major.toLowerCase();
                if (name.includes(q)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// ── Filters ───────────────────────────────────────────────────
function initFilters() {
    // Multi-select filter chips
    document.querySelectorAll('.filter-chip[data-category]').forEach(chip => {
        chip.addEventListener('click', () => {
            const category = chip.dataset.category;
            const value = chip.dataset.value;

            if (chip.classList.contains('active')) {
                // Deselect
                chip.classList.remove('active');
                const idx = activeFilters[category].indexOf(value);
                if (idx > -1) activeFilters[category].splice(idx, 1);
            } else {
                // Select
                chip.classList.add('active');
                activeFilters[category].push(value);
            }

            renderAllUniversities();
        });
    });

    // Sort dropdown
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            renderAllUniversities();
        });
    }

    // Clear all filters
    const clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => clearAllFilters());
    }

    // No results reset
    const noResultsReset = document.getElementById('noResultsReset');
    if (noResultsReset) {
        noResultsReset.addEventListener('click', () => clearAllFilters());
    }
}

function clearAllFilters() {
    activeFilters = { model: [], type: [], city: [] };
    currentSort = 'default';

    priceMin = 0;
    priceMax = 400000;
    const minInput = document.getElementById('priceMin');
    const maxInput = document.getElementById('priceMax');
    if (minInput) minInput.value = 0;
    if (maxInput) maxInput.value = 400000;
    const valueDisplay = document.getElementById('priceRangeValue');
    if (valueDisplay) valueDisplay.textContent = 'Any';
    const trackFill = document.getElementById('priceTrackFill');
    if (trackFill) { trackFill.style.left = '0%'; trackFill.style.right = '0%'; }

    // Reset chip UI
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));

    // Reset sort dropdown
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'default';

    // Reset search
    const uniInput = document.getElementById('uniSearchInput');
    if (uniInput) uniInput.value = '';

    renderAllUniversities();
}

// ── Modal ─────────────────────────────────────────────────────
function initModal() {
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(uniId) {
    const uni = universities.find(u => u.id === uniId);
    if (!uni) return;

    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <div class="modal-header">
            <div class="modal-emoji">${uni.emoji}</div>
            <h2 class="modal-name">${getLangField(uni, 'name')}</h2>
            <div class="modal-meta">
                <span class="modal-meta-item">${uni.modelEmoji} ${getLangField(uni, 'model')} Model</span>
                <span class="modal-meta-item">📍 ${getLangField(uni, 'location')}</span>
                <span class="modal-meta-item">${getLangField(uni, 'type')}</span>
                <span class="modal-meta-item">📅 Founded ${uni.founded}</span>
            </div>
            <p class="modal-desc">${getLangField(uni, 'overview')}</p>
        </div>

        <div class="modal-info-grid">
            <div class="modal-info-item">
                <div class="modal-info-value">${uni.founded}</div>
                <div class="modal-info-label">Founded</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-value">${uni.students}</div>
                <div class="modal-info-label">Students</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-value">${getLangField(uni, 'type')}</div>
                <div class="modal-info-label">Type</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-value">${getLangField(uni, 'city')}</div>
                <div class="modal-info-label">City</div>
            </div>
        </div>

        <div class="modal-section" style="margin-top:28px;">
            <div class="modal-section-title" style="display:flex;justify-content:space-between;align-items:center;">
                <span>💰 Tuition</span>
                <button class="calc-cost-btn" onclick="openCalculator(${uni.id})">🧮 Plan Cost</button>
            </div>
            <p style="font-size:16px;font-weight:600;color:var(--accent-amber);">${getLangField(uni, 'tuition')}</p>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">🏆 Key Strengths</div>
            <div class="modal-strengths">
                ${getLangArray(uni, 'strengths').map(s => `<span class="modal-strength-tag">${s}</span>`).join('')}
            </div>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">🏫 Faculties</div>
            <div class="modal-faculties-list">
                ${getLangArray(uni, 'faculties').map(f => `<div class="modal-faculty-item">${f}</div>`).join('')}
            </div>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">📚 Programs Offered</div>
            <div class="modal-strengths">
                ${getLangArray(uni, 'majors').map(m => `<span class="modal-strength-tag" style="background:rgba(255, 183, 77,0.08);border-color:rgba(255, 183, 77,0.2);color:var(--accent-cyan);">${m}</span>`).join('')}
            </div>
        </div>
    `;

    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
}

// ── Bookmarks ─────────────────────────────────────────────────
function isBookmarked(uniId) {
    return bookmarkedUnis.includes(uniId) || bookmarkedUnis.includes(uniId.toString());
}

function toggleBookmark(uniId, btn) {
    const idx = bookmarkedUnis.indexOf(uniId);
    if (idx > -1) {
        bookmarkedUnis.splice(idx, 1);
        btn.classList.remove('bookmarked');
        btn.querySelector('svg').setAttribute('fill', 'none');
    } else {
        bookmarkedUnis.push(uniId);
        btn.classList.add('bookmarked', 'just-bookmarked');
        btn.querySelector('svg').setAttribute('fill', 'currentColor');
        setTimeout(() => btn.classList.remove('just-bookmarked'), 500);
    }
    localStorage.setItem('unicompass_bookmarks', JSON.stringify(bookmarkedUnis));
    // Update all bookmark buttons for this uni
    document.querySelectorAll(`.bookmark-btn[data-bookmark-id="${uniId}"]`).forEach(b => {
        if (b !== btn) {
            if (isBookmarked(uniId)) {
                b.classList.add('bookmarked');
                b.querySelector('svg').setAttribute('fill', 'currentColor');
            } else {
                b.classList.remove('bookmarked');
                b.querySelector('svg').setAttribute('fill', 'none');
            }
        }
    });

    // Update recommendations if we are on home tab
    if (typeof renderRecommendations === 'function') {
        renderRecommendations();
    }
    
    // Sync Dashboard
    if (typeof renderKanban === 'function') {
        renderKanban();
    }
}

// ── Price Filter ──────────────────────────────────────────────
function initPriceFilter() {
    const minInput = document.getElementById('priceMin');
    const maxInput = document.getElementById('priceMax');
    const valueDisplay = document.getElementById('priceRangeValue');
    const trackFill = document.getElementById('priceTrackFill');
    if (!minInput || !maxInput) return;

    function updatePriceFilter() {
        let min = parseInt(minInput.value);
        let max = parseInt(maxInput.value);

        // Prevent overlap
        if (min > max - 10000) {
            if (this === minInput) {
                min = max - 10000;
                minInput.value = min;
            } else {
                max = min + 10000;
                maxInput.value = max;
            }
        }

        priceMin = min;
        priceMax = max;

        // Update display
        if (min === 0 && max >= 400000) {
            valueDisplay.textContent = 'Any';
        } else if (min === 0) {
            valueDisplay.textContent = `Up to ${(max/1000).toFixed(0)}K`;
        } else if (max >= 400000) {
            valueDisplay.textContent = `${(min/1000).toFixed(0)}K+`;
        } else {
            valueDisplay.textContent = `${(min/1000).toFixed(0)}K – ${(max/1000).toFixed(0)}K`;
        }

        // Update track fill
        const total = 400000;
        const leftPercent = (min / total) * 100;
        const rightPercent = 100 - (max / total) * 100;
        if (trackFill) {
            trackFill.style.left = leftPercent + '%';
            trackFill.style.right = rightPercent + '%';
        }

        renderAllUniversities();
    }

    minInput.addEventListener('input', updatePriceFilter);
    maxInput.addEventListener('input', updatePriceFilter);
}

// ── Back To Top ───────────────────────────────────────────────
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ── Scroll Progress Bar ───────────────────────────────────────
function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = percent + '%';
    });
}

// ── 3D Card Tilt ──────────────────────────────────────────────
function initCardTilt() {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.uni-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const isHovering = (
                e.clientX >= rect.left && e.clientX <= rect.right &&
                e.clientY >= rect.top && e.clientY <= rect.bottom
            );

            if (isHovering) {
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -4;
                const rotateY = ((x - centerX) / centerX) * 4;

                card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                card.classList.add('tilt-active');
            } else if (card.classList.contains('tilt-active')) {
                card.style.transform = '';
                card.classList.remove('tilt-active');
            }
        });
    });
}

// ── Ripple Effect ─────────────────────────────────────────────
function initRippleEffect() {
    const buttons = document.querySelectorAll('.cta-btn, .search-btn, .no-results-reset');
    buttons.forEach(btn => {
        btn.classList.add('ripple-container');
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ── Typewriter Effect ─────────────────────────────────────────
function initTypewriter() {
    const el = document.getElementById('typewriterText');
    if (!el) return;

    const phrases = [
        'Compare Egyptian universities side-by-side.',
        'Explore programs, tuition, and education models.',
        'Find what each institution is truly known for.',
        'Make your university decision with clarity.'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isPaused) {
            setTimeout(type, 1500);
            isPaused = false;
            isDeleting = true;
            return;
        }

        if (!isDeleting) {
            el.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentPhrase.length) {
                isPaused = true;
            }
        } else {
            el.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        const speed = isDeleting ? 30 : 50;
        setTimeout(type, speed);
    }

    // Start after a delay
    setTimeout(type, 1000);
}

// ── AI Match Finder Quiz ─────────────────────────────────────────
let quizSelections = { major: null, city: null, budget: null };

function initMatchFinder() {
    const card = document.querySelector('.match-finder-card');
    if (!card) return;

    // Handle option click
    card.querySelectorAll('.match-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            const value = btn.dataset.value;

            // Save choice
            quizSelections[category] = value;

            // Highlight choice
            btn.parentElement.querySelectorAll('.match-option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            // Navigate next step after a tiny delay
            const stepEl = btn.closest('.match-step');
            const nextStepNum = parseInt(stepEl.dataset.step) + 1;
            
            setTimeout(() => {
                if (nextStepNum <= 3) {
                    goToMatchStep(nextStepNum);
                } else {
                    calculateAndShowMatches();
                }
            }, 300);
        });
    });

    // Handle back button click
    card.querySelectorAll('.match-back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const stepEl = btn.closest('.match-step');
            const prevStepNum = parseInt(stepEl.dataset.step) - 1;
            goToMatchStep(prevStepNum);
        });
    });

    // Handle reset click
    const resetBtn = card.querySelector('.match-reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            quizSelections = { major: null, city: null, budget: null };
            card.querySelectorAll('.match-option-btn').forEach(b => b.classList.remove('selected'));
            goToMatchStep(1);
        });
    }
}

function goToMatchStep(stepNum) {
    const card = document.querySelector('.match-finder-card');
    card.querySelectorAll('.match-step').forEach(step => {
        step.classList.remove('active');
        if (step.dataset.step == stepNum) {
            step.classList.add('active');
        }
    });
}

function calculateAndShowMatches() {
    const list = document.getElementById('matchResultsList');
    if (!list) return;

    if (!quizSelections.major || !quizSelections.city || !quizSelections.budget) {
        goToMatchStep(1);
        return;
    }

    // Calculate score for each university
    const matches = universities.map(uni => {
        let score = 0;

        // 1. Major match (40%)
        const hasMajor = getLangArray(uni, 'majors').some(m => m.toLowerCase().includes(quizSelections.major.toLowerCase()));
        if (hasMajor) score += 40;

        // 2. City match (30%)
        if (quizSelections.city === 'any') {
            score += 30;
        } else if (getLangField(uni, 'city').toLowerCase() === quizSelections.city.toLowerCase()) {
            score += 30;
        }

        // 3. Budget match (30%)
        const tuitionVal = parseTuition(getLangField(uni, 'tuition'));
        if (quizSelections.budget === 'public') {
            if (tuitionVal < 10000) score += 30;
            else if (tuitionVal <= 100000) score += 10;
        } else if (quizSelections.budget === 'medium') {
            if (tuitionVal >= 10000 && tuitionVal <= 150000) score += 30;
            else if (tuitionVal < 10000) score += 20;
        } else if (quizSelections.budget === 'premium') {
            if (tuitionVal > 150000) score += 30;
            else if (tuitionVal >= 10000 && tuitionVal <= 150000) score += 15;
        }

        return { uni, score };
    });

    // Sort matches by score descending
    matches.sort((a, b) => b.score - a.score);

    // Render top 3 matches
    const topMatches = matches.slice(0, 3);
    list.innerHTML = topMatches.map(match => `
        <div class="match-result-item" onclick="openModal(${match.uni.id})">
            <div class="match-result-info">
                <span class="match-result-emoji">${match.uni.emoji}</span>
                <div class="match-result-details">
                    <h4>${match.getLangField(uni, 'name')}</h4>
                    <p>📍 ${match.getLangField(uni, 'location')} · 🏛️ ${match.getLangField(uni, 'model')} Model</p>
                </div>
            </div>
            <div class="match-score-badge">
                <span>🔥</span>
                <span>${match.score}% Match</span>
            </div>
        </div>
    `).join('');

    goToMatchStep('results');
}

// ── Floating Compare Drawer ─────────────────────────────────
function initCompareDrawer() {
    const compareBtn = document.getElementById('compareDrawerBtn');
    const clearBtn = document.getElementById('compareDrawerClear');
    if (!compareBtn || !clearBtn) return;

    compareBtn.addEventListener('click', () => {
        if (compareSelected.length < 2) {
            alert('Please select at least 2 universities to compare.');
            return;
        }
        switchTab('compare');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    clearBtn.addEventListener('click', () => {
        compareSelected = [];
        document.querySelectorAll('.compare-uni-btn').forEach(btn => btn.classList.remove('selected'));
        document.querySelectorAll('.card-compare-btn').forEach(btn => btn.classList.remove('selected'));
        updateCompareTable();
        updateCompareDrawer();
    });
}

function updateCompareDrawer() {
    const drawer = document.getElementById('compareDrawer');
    const countEl = document.getElementById('compareDrawerCount');
    const iconsEl = document.getElementById('compareDrawerIcons');
    if (!drawer || !countEl || !iconsEl) return;

    if (compareSelected.length > 0) {
        countEl.textContent = `${compareSelected.length} Selected`;
        
        // Populate icons
        iconsEl.innerHTML = compareSelected.map(id => {
            const uni = universities.find(u => u.id === id);
            return uni ? `<div class="compare-drawer-icon-bubble" title="${getLangField(uni, 'name')}">${uni.emoji}</div>` : '';
        }).join('');
        
        drawer.classList.add('show');
    } else {
        drawer.classList.remove('show');
    }
}

function isCompareSelected(uniId) {
    return compareSelected.includes(uniId);
}

function toggleCardCompare(uniId, btn) {
    const index = compareSelected.indexOf(uniId);

    if (index > -1) {
        compareSelected.splice(index, 1);
        btn.classList.remove('selected');
    } else {
        if (compareSelected.length >= 3) {
            const firstId = compareSelected.shift();
            // Deselect card compare buttons and tab compare buttons
            document.querySelectorAll(`.card-compare-btn[data-compare-id="${firstId}"]`).forEach(b => b.classList.remove('selected'));
            document.querySelector(`.compare-uni-btn[data-uni-id="${firstId}"]`)?.classList.remove('selected');
        }
        compareSelected.push(uniId);
        btn.classList.add('selected');
    }

    // Sync Compare Tab buttons
    document.querySelectorAll(`.compare-uni-btn[data-uni-id="${uniId}"]`).forEach(b => {
        if (isCompareSelected(uniId)) {
            b.classList.add('selected');
        } else {
            b.classList.remove('selected');
        }
    });

    // Update other instances of card compare buttons for this uni (e.g. recommendations grid vs main grid)
    document.querySelectorAll(`.card-compare-btn[data-compare-id="${uniId}"]`).forEach(b => {
        if (b !== btn) {
            if (isCompareSelected(uniId)) {
                b.classList.add('selected');
            } else {
                b.classList.remove('selected');
            }
        }
    });

    updateCompareTable();
    updateCompareDrawer();
}

// ── Visual City Explorer ────────────────────────────────────
function exploreCity(city) {
    // Switch to Universities tab
    switchTab('universities');
    
    // Set filter to city
    const locationFilter = document.getElementById('locationFilter');
    if (locationFilter) {
        locationFilter.value = city;
        // Trigger filter manually
        filterUniversities();
    }
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Application Dashboard (Kanban) ──────────────────────────
let kanbanStatuses = JSON.parse(localStorage.getItem('uniKanbanStatuses')) || {};

function initKanban() {
    renderKanban();
}

function renderKanban() {
    const columns = {
        shortlisted: document.querySelector('.kanban-column[data-status="shortlisted"] .kanban-cards-container'),
        applied: document.querySelector('.kanban-column[data-status="applied"] .kanban-cards-container'),
        accepted: document.querySelector('.kanban-column[data-status="accepted"] .kanban-cards-container')
    };

    if (!columns.shortlisted) return;

    // Clear columns
    Object.values(columns).forEach(col => col.innerHTML = '');

    let counts = { shortlisted: 0, applied: 0, accepted: 0 };

    bookmarkedUnis.forEach(id => {
        const uni = universities.find(u => u.id === parseInt(id));
        if (!uni) return;

        const status = kanbanStatuses[id] || 'shortlisted';
        if (columns[status]) {
            columns[status].appendChild(createKanbanCard(uni));
            counts[status]++;
        }
    });

    // Update counts and empty states
    Object.keys(columns).forEach(status => {
        const countEl = document.getElementById(`count-${status}`);
        if (countEl) countEl.textContent = counts[status];

        if (counts[status] === 0) {
            columns[status].innerHTML = `<div class="kanban-empty">Drag universities here</div>`;
        }
    });
}

function createKanbanCard(uni) {
    const div = document.createElement('div');
    div.className = 'kanban-card';
    div.draggable = true;
    div.dataset.uniId = uni.id;
    div.ondragstart = dragCard;

    div.innerHTML = `
        <div class="kanban-card-header">
            <div class="kanban-card-emoji">${uni.emoji}</div>
            <div>
                <div class="kanban-card-title">${uni.shortName}</div>
                <div class="kanban-card-city">${getLangField(uni, 'city')}</div>
            </div>
        </div>
        <div class="kanban-card-footer">
            <span class="kanban-card-tuition">${getLangField(uni, 'tuition').split(' ')[0]} EGP/yr</span>
            <button class="kanban-card-btn" onclick="openModal(${uni.id})" title="View Details">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
            </button>
        </div>
    `;
    return div;
}

function dragCard(event) {
    event.dataTransfer.setData('text/plain', event.target.dataset.uniId);
    event.target.style.opacity = '0.5';
}

function allowDrop(event) {
    event.preventDefault();
    const col = event.target.closest('.kanban-column');
    if (col) {
        col.classList.add('drag-over');
    }
}

function dropCard(event, newStatus) {
    event.preventDefault();
    document.querySelectorAll('.kanban-column').forEach(c => c.classList.remove('drag-over'));
    
    const uniId = event.dataTransfer.getData('text/plain');
    if (uniId) {
        kanbanStatuses[uniId] = newStatus;
        localStorage.setItem('uniKanbanStatuses', JSON.stringify(kanbanStatuses));
        renderKanban();
    }
}

document.addEventListener('dragend', (e) => {
    if (e.target.classList.contains('kanban-card')) {
        e.target.style.opacity = '1';
    }
    document.querySelectorAll('.kanban-column').forEach(c => c.classList.remove('drag-over'));
});
document.addEventListener('dragleave', (e) => {
    const col = e.target.closest('.kanban-column');
    if (col) col.classList.remove('drag-over');
});

// ── Interactive Tuition Calculator ─────────────────────────
let calcBaseTuitionVal = 0;

function openCalculator(uniId) {
    const uni = universities.find(u => u.id === uniId);
    if (!uni) return;

    // Set UI
    document.getElementById('calcUniName').textContent = getLangField(uni, 'name');
    document.getElementById('calcBaseTuition').textContent = getLangField(uni, 'tuition');
    calcBaseTuitionVal = parseTuition(getLangField(uni, 'tuition')) || 0;
    
    // Show Modal
    document.getElementById('calcModalOverlay').classList.add('show');
    updateCalculator();
}

function closeCalculator() {
    document.getElementById('calcModalOverlay').classList.remove('show');
}

function updateCalculator() {
    const years = parseInt(document.getElementById('sliderYears').value) || 4;
    const living = parseInt(document.getElementById('sliderLiving').value) || 0;
    const books = parseInt(document.getElementById('sliderBooks').value) || 0;

    document.getElementById('valYears').textContent = years;
    document.getElementById('valLiving').textContent = living.toLocaleString();
    document.getElementById('valBooks').textContent = books.toLocaleString();

    const yearlyTotal = calcBaseTuitionVal + living + books;
    const grandTotal = yearlyTotal * years;

    document.getElementById('calcTotalCost').textContent = grandTotal.toLocaleString() + ' EGP';
}

// Add event listeners to sliders
document.addEventListener('DOMContentLoaded', () => {
    ['sliderYears', 'sliderLiving', 'sliderBooks'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updateCalculator);
    });
});


// -- Roadmaps Data & Logic ----------------------------------
const roadmapsData = window.nativeRoadmapsData || [];

function renderRoadmapSelection() {
    const grid = document.getElementById("roadmapSelectionGrid");
    if (!grid) return;
    grid.innerHTML = "";
    
    roadmapsData.forEach(rm => {
        const card = document.createElement("div");
        card.className = "roadmap-select-card";
        card.innerHTML = `
            <div class="roadmap-select-icon">${rm.icon}</div>
            <h3 class="roadmap-select-title">${rm.title}</h3>
            <p class="roadmap-desc">${rm.description}</p>
        `;
        card.addEventListener("click", () => openRoadmap(rm.id));
        grid.appendChild(card);
    });
}

function getRoadmapStatus(nodeId) {
    const statuses = JSON.parse(localStorage.getItem("roadmapStatuses") || "{}");
    return statuses[nodeId] || "pending";
}

function updateRoadmapStatus(nodeId, status) {
    const statuses = JSON.parse(localStorage.getItem("roadmapStatuses") || "{}");
    statuses[nodeId] = status;
    localStorage.setItem("roadmapStatuses", JSON.stringify(statuses));
    
    // Rerender active roadmap to update node classes
    const activeRoadmapTitle = document.getElementById("roadmapHeader").querySelector("h2");
    if (activeRoadmapTitle) {
        // find roadmap id
        const rm = roadmapsData.find(r => activeRoadmapTitle.textContent.includes(r.title));
        if (rm) openRoadmap(rm.id);
    }
}

function openRoadmapDrawer(node) {
    const drawer = document.getElementById("roadmapNodeDrawer");
    if(!drawer) return;
    
    // Basic Markdown Parser
    let html = node.content || "";
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^\*\*([^*]+)\*\*/gim, '<strong>$1</strong>');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>');
    html = html.replace(/\n- (.*)/gim, '<br>• $1');
    html = html.replace(/\n/gim, '<br>');
    
    document.getElementById("drawerNodeTitle").textContent = node.title;
    document.getElementById("drawerNodeContent").innerHTML = html;
    
    const statusSelect = document.getElementById("drawerNodeStatus");
    statusSelect.value = getRoadmapStatus(node.id);
    statusSelect.onchange = (e) => {
        updateRoadmapStatus(node.id, e.target.value);
    };
    
    drawer.classList.add("open");
}

function closeRoadmapDrawer() {
    const drawer = document.getElementById("roadmapNodeDrawer");
    if(drawer) drawer.classList.remove("open");
}

function openRoadmap(id) {
    const rm = roadmapsData.find(r => r.id === id);
    if (!rm) return;
    
    const canvasWrapper = document.getElementById("roadmapCanvasWrapper");
    canvasWrapper.style.display = "block";
    canvasWrapper.classList.add("full-screen-roadmap-modal");
    
    document.getElementById("roadmapHeader").innerHTML = `
        <div class="roadmap-modal-close" id="closeRoadmapModalBtn"><i class="fas fa-times"></i></div>
        <div class="roadmap-select-icon" style="font-size: 64px;">${rm.icon}</div>
        <h2 style="font-size: 32px; color: var(--text-primary); margin-bottom: 10px;">${rm.title} Roadmap</h2>
        <p class="roadmap-desc" style="max-width: 600px; margin: 0 auto;">${rm.description}</p>
    `;

    document.getElementById("closeRoadmapModalBtn").addEventListener("click", () => {
        document.getElementById("roadmapCanvasWrapper").style.display = "none";
        document.getElementById("roadmapSelectionGrid").style.display = "grid";
        document.getElementById("roadmapsMainHeader").style.display = "block";
        canvasWrapper.classList.remove("full-screen-roadmap-modal");
    });
    
    const treeContainer = document.getElementById("roadmapTreeContainer");
    treeContainer.innerHTML = `
        <div class="roadmap-spine">
            <div class="roadmap-spine-glow"></div>
        </div>
    `;
    
    rm.levels.forEach((lvl, idx) => {
        const levelEl = document.createElement("div");
        levelEl.className = "roadmap-level";
        
        const alignClass = idx % 2 === 0 ? "align-left" : "align-right";
        levelEl.classList.add(alignClass);
        
        levelEl.innerHTML = `<div class="roadmap-marker"></div>`;
        
        const nodesContainer = document.createElement("div");
        nodesContainer.className = "roadmap-nodes-group";
        
        const topics = lvl.nodes.filter(n => n.type === 'topic');
        const todos = lvl.nodes.filter(n => n.type === 'todo' || n.type === 'subtopic');
        const resources = lvl.nodes.filter(n => n.type === 'resourceButton');

        // Render main topics
        topics.forEach(node => {
            const status = getRoadmapStatus(node.id);
            const nodeEl = document.createElement("div");
            nodeEl.className = `roadmap-node node-type-topic status-${status}`;
            nodeEl.dataset.id = node.id;
            nodeEl.innerHTML = `<div class="roadmap-node-title">${node.title}</div>`;
            nodeEl.addEventListener("click", () => openRoadmapDrawer(node));
            nodesContainer.appendChild(nodeEl);
        });

        // Render subtasks and resources in a connected hierarchy
        if (todos.length > 0 || resources.length > 0) {
            const subContainer = document.createElement("div");
            subContainer.className = "roadmap-sub-container";
            
            todos.forEach((node, i) => {
                const status = getRoadmapStatus(node.id);
                const nodeEl = document.createElement("div");
                nodeEl.style.animationDelay = `${i * 0.1}s`;
                nodeEl.className = `roadmap-node node-type-todo status-${status}`;
                nodeEl.dataset.id = node.id;
                nodeEl.innerHTML = `
                    <div class="todo-checkbox"></div>
                    <div class="roadmap-node-title">${node.title}</div>
                `;
                nodeEl.addEventListener("click", () => openRoadmapDrawer(node));
                subContainer.appendChild(nodeEl);
            });

            resources.forEach((node, i) => {
                const status = getRoadmapStatus(node.id);
                const nodeEl = document.createElement("div");
                nodeEl.style.animationDelay = `${(todos.length + i) * 0.1}s`;
                nodeEl.className = `roadmap-node node-type-resource status-${status}`;
                nodeEl.dataset.id = node.id;
                
                let tag = "Resource";
                if(node.title.toLowerCase().includes("course")) tag = "Course";
                else if(node.title.toLowerCase().includes("article") || node.title.toLowerCase().includes("paper")) tag = "Article";
                else if(node.title.toLowerCase().includes("book")) tag = "Book";

                nodeEl.innerHTML = `
                    <div class="roadmap-node-title">${node.title}</div>
                    <div class="resource-tag tag-${tag.toLowerCase()}">${tag}</div>
                `;
                nodeEl.addEventListener("click", () => openRoadmapDrawer(node));
                subContainer.appendChild(nodeEl);
            });

            nodesContainer.appendChild(subContainer);
        }
        
        levelEl.appendChild(nodesContainer);
        treeContainer.appendChild(levelEl);
    });
    
    setTimeout(() => {
        const levels = document.querySelectorAll(".roadmap-level");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        }, { threshold: 0.1 });
        levels.forEach(l => observer.observe(l));
    }, 100);
}

document.addEventListener("DOMContentLoaded", () => {
    const backBtn = document.getElementById("backToRoadmapsBtn");
    if(backBtn) {
        backBtn.addEventListener("click", () => {
            document.getElementById("roadmapCanvasWrapper").style.display = "none";
            document.getElementById("roadmapSelectionGrid").style.display = "grid";
            
            const mainHeader = document.getElementById("roadmapsMainHeader");
            if(mainHeader) mainHeader.style.display = "block";
        });
    }
    
    // Close drawer logic
    const drawerCloseBtn = document.getElementById("drawerCloseBtn");
    if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener("click", closeRoadmapDrawer);
    }
    
    renderRoadmapSelection();
});


// ── Authentication & Database Sync ──────────────────────────────
let authMode = 'login'; // 'login' or 'register'
let currentUser = null;
const API_BASE = 'http://localhost:3000/api';

function openAuthModal() {
    const modal = document.getElementById('authModalOverlay');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeAuthModal() {
    const modal = document.getElementById('authModalOverlay');
    modal.classList.remove('show');
    setTimeout(() => modal.style.display = 'none', 300);
}

function toggleAuthMode() {
    authMode = authMode === 'login' ? 'register' : 'login';
    document.getElementById('authTitle').textContent = authMode === 'login' ? 'Welcome Back' : 'Create an Account';
    document.getElementById('authSubtitle').textContent = authMode === 'login' ? 'Log in to save your progress' : 'Sign up to build your profile';
    document.getElementById('authSubmitBtn').textContent = authMode === 'login' ? 'Log In' : 'Sign Up';
    document.getElementById('authSwitchText').textContent = authMode === 'login' ? "Don't have an account?" : "Already have an account?";
    document.getElementById('authSwitchBtn').textContent = authMode === 'login' ? "Sign Up" : "Log In";
    document.getElementById('authNameGroup').style.display = authMode === 'login' ? 'none' : 'block';
    
    // reset error
    document.getElementById('authError').style.display = 'none';
    document.getElementById('authError').textContent = '';
}

async function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    const name = document.getElementById('authName').value;
    
    const endpoint = authMode === 'login' ? '/login' : '/register';
    const payload = authMode === 'login' ? { email, password } : { name, email, password };
    
    try {
        const res = await fetch(API_BASE + endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        
        if (!res.ok) {
            document.getElementById('authError').style.display = 'block';
            document.getElementById('authError').textContent = data.error || 'Authentication failed';
            return;
        }
        
        // Success
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('auth_user', JSON.stringify(data.user));
        closeAuthModal();
        checkAuthStatus();
    } catch (err) {
        document.getElementById('authError').style.display = 'block';
        document.getElementById('authError').textContent = 'Server connection error';
    }
}

async function checkAuthStatus() {
    const token = localStorage.getItem('auth_token');
    const userJson = localStorage.getItem('auth_user');
    const authNavBtn = document.getElementById('authNavBtn');
    
    if (token && userJson) {
        currentUser = JSON.parse(userJson);
        if(authNavBtn) {
            authNavBtn.textContent = 'Log Out';
            authNavBtn.onclick = handleLogout;
        }
        
        // Fetch user data from server
        try {
            const res = await fetch(API_BASE + '/user/data', {
                headers: { 'Authorization': 'Bearer ' + token }
            });
            if (res.ok) {
                const data = await res.json();
                if(data.bookmarked_unis) bookmarkedUnis = JSON.parse(data.bookmarked_unis);
                if(data.kanban_state) kanbanData = JSON.parse(data.kanban_state);
                
                // Refresh UI
                if(typeof renderKanban === 'function') renderKanban();
                if(typeof filterUnis === 'function') filterUnis();
            }
        } catch (err) {
            console.error('Failed to sync data from server', err);
        }
    } else {
        currentUser = null;
        if(authNavBtn) {
            authNavBtn.textContent = 'Log In';
            authNavBtn.onclick = openAuthModal;
        }
    }
}

function handleLogout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    currentUser = null;
    checkAuthStatus();
    // clear local data for safety
    bookmarkedUnis = [];
    kanbanData = { shortlisted: [], applied: [], accepted: [] };
    if(typeof renderKanban === 'function') renderKanban();
    if(typeof filterUnis === 'function') filterUnis();
}

// Override Save Functions to sync with server
const originalSaveKanban = window.saveKanban;
window.saveKanban = function() {
    if(originalSaveKanban) originalSaveKanban();
    syncDataToServer();
};

const originalToggleBookmark = window.toggleBookmark;
window.toggleBookmark = function(uniId, e) {
    if(originalToggleBookmark) originalToggleBookmark(uniId, e);
    syncDataToServer();
};

let syncTimeout;
function syncDataToServer() {
    const token = localStorage.getItem('auth_token');
    if (!token) return; // Only sync if logged in
    
    clearTimeout(syncTimeout);
    syncTimeout = setTimeout(async () => {
        try {
            await fetch(API_BASE + '/user/data', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({
                    bookmarked_unis: bookmarkedUnis,
                    kanban_state: kanbanData
                })
            });
        } catch (err) {
            console.error('Failed to sync to server', err);
        }
    }, 1000); // Debounce for 1 second
}

// Run auth check on load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
});
