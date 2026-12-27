/**
 * ═══════════════════════════════════════════════════════════════════
 * 🎛️ САЙТЫН ТОХИРГОО - БҮГДИЙГ ЭНЭ НЭГ ФАЙЛААС УДИРДАНА!
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Энэ файлыг засварлаж сайтын бүх мэдээллийг өөрчлөх боломжтой.
 * Оюутнууд энэ файлыг л засварлавал өөрийн сайтаа тохируулна.
 * 
 * ЗААВАР:
 * 1. Суpabase credentials-ийг .env файлд оруулах
 * 2. Энэ файлын доорх тохиргоог өөрчлөх
 * 3. npm run dev эсвэл npm run build хийх
 * 
 * ═══════════════════════════════════════════════════════════════════
 */

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  1️⃣ САЙТЫН ҮНДСЭН МЭДЭЭЛЭЛ                                     ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const SITE_CONFIG = {
  // Сайтын нэр (Navbar болон Title дээр гарна)
  siteName: "Unur Movie",
  
  // Сайтын тайлбар (Browser tab, SEO)
  siteDescription: "Монгол хэл дээрх орчин үеийн кино үзэх платформ",
  
  // Сайтын logo эсвэл emoji
  siteLogo: "🍿", // Өөрчилж болно: "🎥", "📺", "🍿" гэх мэт
  
  // Footer текст
  footerText: "© 2026 Unur Movie. Бүх эрх хуулиар хамгаалагдсан.",
  
  // Admin анхдагч credentials (эхний удаа signup хийх)
  defaultAdmin: {
    email: "admin@test.com",
    password: "123456",
    note: "Эхний admin хэрэглэгч үүсгэхдээ signup хийгээд SQL дээр role='admin' болго"
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  2️⃣ SUPABASE ТОХИРГОО (.env файлаас унших)                    ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const SUPABASE_CONFIG = {
  // Эдгээр утгыг .env файлд оруулна:
  // VITE_SUPABASE_URL=https://xxxxx.supabase.co
  // VITE_SUPABASE_ANON_KEY=eyJhbGci...
  
  url: import.meta.env.VITE_SUPABASE_URL || "",
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
  
  // Storage bucket нэр (зураг upload хийх газар)
  storageBucket: "movie-thumbnails",
  
  // Зургийн хэмжээний хязгаар (байтаар, 5MB)
  maxImageSize: 5 * 1024 * 1024,
  
  // Зөвшөөрөгдсөн зургийн формат
  allowedImageTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'],
  
  // Database tables
  tables: {
    users: "users",
    movies: "movies"
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  3️⃣ НИЙГМИЙН СҮЛЖЭЭНИЙ ХОЛБООСУУД                             ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const SOCIAL_LINKS = {
  // Facebook хуудасны link (Member хүсэлт илгээхэд ашиглагдана)
  // Хоосон бол Facebook товч харагдахгүй
  facebook: "https://www.facebook.com/share/1CdK1eBBcE/?mibextid=wwXIfr",
  
  // Instagram (хэрэв байвал)
  instagram: "",
  
  // YouTube channel (хэрэв байвал)
  youtube: "",
  
  // Telegram group/channel (хэрэв байвал)
  telegram: "",
  
  // Twitter/X (хэрэв байвал)
  twitter: "",
  
  // Email холбоо барих
  email: "support@kinosite.mn"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  4️⃣ MEGA.NZ ТОХИРГОО                                          ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const MEGA_CONFIG = {
  // MEGA.nz domain
  domain: "https://mega.nz",
  
  // MEGA embed URL format автоматаар солино
  // Жишээ: https://mega.nz/file/xxx#yyy => https://mega.nz/embed/xxx#yyy
  autoConvertToEmbed: true,
  
  // MEGA video player тохиргоо
  embedSettings: {
    width: "100%",
    height: "600px",
    allowFullscreen: true,
    frameBorder: "0"
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  5️⃣ ВИДЕО ПЛАТФОРМУУД (Дэмжигдсэн платформууд)                ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const VIDEO_PLATFORMS = {
  youtube: {
    name: "YouTube",
    enabled: true,
    embedPrefix: "https://www.youtube.com/embed/",
    icon: "mdi:youtube"
  },
  
  mega: {
    name: "MEGA.nz",
    enabled: true,
    embedPrefix: "https://mega.nz/embed/",
    icon: "mdi:cloud"
  },
  
  googleDrive: {
    name: "Google Drive",
    enabled: true,
    embedPrefix: "https://drive.google.com/file/d/",
    embedSuffix: "/preview",
    icon: "mdi:google-drive"
  },
  
  // Бусад платформ нэмж болно
  vimeo: {
    name: "Vimeo",
    enabled: false,
    embedPrefix: "https://player.vimeo.com/video/",
    icon: "mdi:vimeo"
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  6️⃣ ХЭРЭГЛЭГЧИЙН ЭРХИЙН ТОХИРГОО                              ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const USER_ROLES = {
  admin: {
    name: "Админ",
    icon: "mdi:shield-crown",
    color: "#7dd3fc", // Тэнгэрийн цэнхэр
    badge: "👑",
    permissions: {
      viewFreeMovies: true,
      viewLockedMovies: true,
      uploadMovies: true,
      deleteMovies: true,
      manageUsers: true,
      accessAdminPanel: true
    }
  },
  
  member: {
    name: "Гишүүн",
    icon: "mdi:star",
    color: "#ffd700", // Алтан шар
    badge: "⭐",
    permissions: {
      viewFreeMovies: true,
      viewLockedMovies: true,
      uploadMovies: false,
      deleteMovies: false,
      manageUsers: false,
      accessAdminPanel: false
    }
  },
  
  user: {
    name: "Хэрэглэгч",
    icon: "mdi:account",
    color: "#4CAF50", // Ногоон
    badge: "👤",
    permissions: {
      viewFreeMovies: true,
      viewLockedMovies: false,
      uploadMovies: false,
      deleteMovies: false,
      manageUsers: false,
      accessAdminPanel: false
    }
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  7️⃣ MEMBER СИСТЕМ ТОХИРГОО                                    ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const MEMBER_CONFIG = {
  // Member болох хуудасны контент
  title: "⭐ Premium Гишүүн болох",
  subtitle: "Бүх контентод хязгааргүй хандах эрх авах",
  
  // Давуу талууд
  benefits: [
    "🎬 Бүх киног үзэх эрх",
    "🔓 Locked контентод нэвтрэх",
    "⚡ Шинэ кино хурдан үзэх",
    "📱 Олон төхөөрөмжөөс үзэх",
    "🎯 Реклам байхгүй",
    "💎 VIP дэмжлэг"
  ],
  
  // Үнийн мэдээлэл
  pricing: "10,000₮",
  
  // Банкны мэдээлэл
  bankInfo: {
    bank: "🏦 Банк: Хаан банк",
    account: "💳 Данс: Удахгүй",
    iban: "🌐 IBAN: Удахгүй",
    receiver: "👤 Хүлээн авагч: Удахгүй"
  },
  
  // Member болох заавар (3 алхам)
  steps: [
    "1️⃣ Member бүртгэл удахгүй нээгдэнэ",
    "2️⃣ Төлбөрийн мэдээлэл энд гарна",
    "3️⃣ Төлбөрийг админ шалгаад таны эрхийг нээнэ"
  ],
  
  // Member болох товчны текст
  buttonText: "Facebook-р холбогдох",
  
  // Member хүсэлт илгээх заавар
  instructions: "Төлбөрийг админ шалгасны дараа эрх нээгдэнэ"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  8️⃣ AUTHENTICATION ТОХИРГОО                                   ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const AUTH_CONFIG = {
  // Google OAuth идэвхтэй эсэх
  googleOAuth: {
    enabled: true,
    buttonText: "Google-р нэвтрэх",
    icon: "mdi:google"
  },
  
  // Email/Password нэвтрэлт идэвхтэй эсэх
  emailPassword: {
    enabled: true,
    loginButtonText: "Нэвтрэх",
    signupButtonText: "Бүртгүүлэх"
  },
  
  // Нууц үгийн шаардлага
  passwordRequirements: {
    minLength: 6,
    requireUppercase: false,
    requireNumber: false,
    requireSpecialChar: false
  },
  
  // Нэвтрэсний дараа очих хуудас
  redirectAfterLogin: "/",
  redirectAfterSignup: "/",
  redirectAfterLogout: "/"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  9️⃣ UI ТОХИРГОО (Өнгө, theme, animation)                      ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const UI_CONFIG = {
  // Үндсэн өнгө (Simple, professional)
  primaryColor: "#0284c7",
  secondaryColor: "#ffffff",
  
  // Accent өнгө
  accentColor: "#ffc107",
  
  // Background - gradient биш, хар өнгө
  backgroundColor: "#0f0f0f",
  backgroundSecondary: "#1a1a1a",
  
  // Text colors
  textPrimary: "#ffffff",
  textSecondary: "rgba(255, 255, 255, 0.7)",
  
  // Border colors
  borderColor: "rgba(255, 255, 255, 0.1)",
  
  // Logo - gradient биш, энгийн улаан
  logoColor: "#38bdf8",
  
  // Animation хурд
  animationSpeed: "0.3s",
  
  // Card hover scale
  cardHoverScale: 1.02,
  
  // Border radius
  borderRadius: "8px",
  
  // Shadow - бага зэрэг
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  🔟 ADMIN ПАНЕЛЫН ТОХИРГОО                                     ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

// Киноны ангиллууд. Энд нэмж, хасаж болно.
// "Бусад" нь шинэ киноны анхны утга тул үлдээгээрэй.
export const MOVIE_CATEGORIES = [
  "Адал явдалт",
  "Инээдмийн",
  "Драм",
  "Хүүхэлдэйн",
  "Аймшгийн",
  "Уран зөгнөлт",
  "Хайр дурлал",
  "Баримтат",
  "Бусад"
];

export const ADMIN_CONFIG = {
  // Панелын гарчиг
  panelTitle: "Админ панел",
  
  // Табууд
  tabs: {
    movies: {
      label: "Кино удирдах",
      icon: "mdi:movie"
    },
    users: {
      label: "Хэрэглэгчид",
      icon: "mdi:account-group"
    }
  },
  
  // Кино нэмэх form
  movieForm: {
    titlePlaceholder: "Жишээ: Avengers",
    descriptionPlaceholder: "Киноны товч тайлбар",
    videoUrlPlaceholder: "YouTube, MEGA.nz, Google Drive линк",
    thumbnailUrlPlaceholder: "Зургийн URL эсвэл upload хийх",
    submitButtonText: "Кино нэмэх",
    uploadButtonText: "Зураг Upload"
  },
  
  // Товчнууд
  buttons: {
    lock: "Түгжих",
    unlock: "Нээх",
    delete: "Устгах",
    edit: "Засах"
  },
  
  // Баталгаажуулах мессежүүд
  confirmMessages: {
    deleteMovie: "Энэ киног устгах уу?",
    deleteUser: "Энэ хэрэглэгчийг устгах уу?",
    changeRole: "Энэ хэрэглэгчийн эрхийг өөрчлөх үү?"
  },
  
  // Амжилтын мессежүүд
  successMessages: {
    movieAdded: "Кино амжилттай нэмэгдлээ!",
    movieDeleted: "Кино амжилттай устгагдлаа!",
    movieUpdated: "Кино амжилттай шинэчлэгдлээ!",
    roleUpdated: "Хэрэглэгчийн эрх шинэчлэгдлээ!"
  }
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  1️⃣1️⃣ SEO & META TAGS                                         ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const SEO_CONFIG = {
  title: "Кино Сайт - Монгол кино үзэх платформ",
  description: "React, TypeScript, Supabase ашигласан орчин үеийн кино үзэх вэбсайт",
  keywords: "кино, монгол кино, movie streaming, react, supabase",
  author: "Кино Сайт",
  ogImage: "/og-image.jpg", // public folder дотор байрших зураг
  twitterHandle: "@kinosite"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  1️⃣2️⃣ АЛДААНЫ МЕССЕЖҮҮД                                       ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const ERROR_MESSAGES = {
  // Authentication
  loginFailed: "Нэвтрэх нэр эсвэл нууц үг буруу байна",
  signupFailed: "Бүртгэл үүсгэхэд алдаа гарлаа",
  emailExists: "Энэ имэйл аль хэдийн бүртгэлтэй байна",
  
  // Database
  fetchFailed: "Мэдээлэл татахад алдаа гарлаа",
  saveFailed: "Хадгалахад алдаа гарлаа",
  deleteFailed: "Устгахад алдаа гарлаа",
  
  // Upload
  uploadFailed: "Зураг upload хийхэд алдаа гарлаа",
  fileTooLarge: "Файлын хэмжээ 5MB-с их байна",
  invalidFileType: "Зөвшөөрөгдөөгүй файлын төрөл",
  
  // Permissions
  noPermission: "Танд энэ үйлдэл хийх эрх байхгүй",
  adminOnly: "Зөвхөн админ хэрэглэгч хандах боломжтой",
  memberOnly: "Энэ контентыг үзэхийн тулд Member болох хэрэгтэй",
  
  // Network
  networkError: "Интернет холболт тасарсан байна",
  serverError: "Серверт алдаа гарлаа. Дахин оролдоно уу"
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  1️⃣3️⃣ FEATURE FLAGS (Онцлогууд идэвхтэй эсэх)                ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

export const FEATURES = {
  // Кино lock/unlock систем
  movieLockSystem: true,
  
  // Member систем
  membershipSystem: true,
  
  // Google OAuth
  googleAuth: true,
  
  // Зураг upload
  imageUpload: true,
  
  // Comments (ирээдүйд нэмэгдэнэ)
  comments: false,
  
  // Ratings (ирээдүйд нэмэгдэнэ)
  ratings: false,
  
  // Watchlist (ирээдүйд нэмэгдэнэ)
  watchlist: false,
  
  // Search & Filter (ирээдүйд нэмэгдэнэ)
  search: false
};

// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃  ✅ ЭЦСИЙН EXPORT (Default export)                            ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

const SiteControl = {
  site: SITE_CONFIG,
  supabase: SUPABASE_CONFIG,
  social: SOCIAL_LINKS,
  mega: MEGA_CONFIG,
  video: VIDEO_PLATFORMS,
  roles: USER_ROLES,
  member: MEMBER_CONFIG,
  auth: AUTH_CONFIG,
  ui: UI_CONFIG,
  categories: MOVIE_CATEGORIES,
  admin: ADMIN_CONFIG,
  seo: SEO_CONFIG,
  errors: ERROR_MESSAGES,
  features: FEATURES
};

export default SiteControl;

/**
 * ═══════════════════════════════════════════════════════════════════
 * 📝 ХЭРЭГЛЭХ ЗААВАР:
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Файлд import хийх:
 * 
 *   import SiteControl from '../config/SiteControl';
 * 
 * Ашиглах:
 * 
 *   // Сайтын нэр авах
 *   <h1>{SiteControl.site.siteName}</h1>
 * 
 *   // Facebook линк авах
 *   <a href={SiteControl.social.facebook}>Facebook</a>
 * 
 *   // User role өнгө авах
 *   <span style={{ color: SiteControl.roles.admin.color }}>
 *     {SiteControl.roles.admin.name}
 *   </span>
 * 
 *   // Feature идэвхтэй эсэхийг шалгах
 *   {SiteControl.features.comments && <CommentSection />}
 * 
 * ═══════════════════════════════════════════════════════════════════
 */
