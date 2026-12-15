import React, { useState, useEffect, useRef } from 'react'
import {
  LayoutDashboard,
  FileText,
  Award,
  FileImage,
  HelpCircle,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  RefreshCw,
  Plus,
  Search,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  Sparkles,
  Upload,
  Check,
  X,
  Send,
  Phone,
  MapPin,
  Building,
  CreditCard,
  Eye,
  Star,
  Layers,
  ChevronRight,
  ShieldCheck,
  Globe,
  Users,
  BarChart3,
  Monitor,
  Smartphone,
  Calendar,
  SendHorizontal,
  CheckSquare,
  Square,
  AlertCircle,
  Video,
  Play,
  Volume2,
  Crop,
  Mic,
  Quote,
  MessageSquareQuote,
  Newspaper,
  Users2,
  Radio,
  Images
} from 'lucide-react'
import {
  adminLogin,
  fetchAdminStats,
  fetchAnalyticsSummary,
  fetchSubscribers,
  deleteSubscriber,
  updateSubscriberStatus,
  sendNewsletterCampaign,
  fetchCampaigns,
  fetchSettings,
  updateSettings,
  fetchArticles,
  createArticle,
  updateArticle,
  deleteArticle,
  fetchAccolades,
  createAccolade,
  updateAccolade,
  deleteAccolade,
  fetchCertificates,
  createCertificate,
  deleteCertificate,
  fetchEventImages,
  createEventImage,
  updateEventImage,
  deleteEventImage,
  fetchAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  moveAnnouncementToEvents,
  fetchFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
  fetchInquiries,
  updateInquiryStatus,
  deleteInquiry,
  uploadImage,
  fetchInsiders,
  createInsider,
  updateInsider,
  deleteInsider,
  uploadMedia,
  deleteMediaFromCloudinary,
  fetchCommitteeMembers,
  createCommitteeMember,
  updateCommitteeMember,
  deleteCommitteeMember,
  fetchMediaBuzz,
  createMediaBuzz,
  updateMediaBuzz,
  deleteMediaBuzz
} from './services/api'
import TiptapEditor from './components/TiptapEditor'
import { mergeEditorTextIntoLayout } from './utils/mergeArticleHtml'
import CircleCropModal from './components/CircleCropModal'
import defaultCircleLeft from './assets/images/circle-left.jpg'
import defaultCircleCenter from './assets/images/circle-facilitator.jpg'
import defaultCircleRight from './assets/images/circle-right.png'
import defaultJoinUsBadge from './assets/images/join-us-badge.png'
import {
  getVideoThumbnailUrl,
  getDeliveryVideoUrl,
  resolveArticleMedia,
  isVideoUrl,
  sanitizeImageUrl
} from './utils/mediaUtils'
import defaultBirthdayCourtyard from './assets/images/birthday-courtyard.jpg'

const DEFAULT_ARTICLE_COVER_IMAGES = {
  'home-of-care': 'https://res.cloudinary.com/ll9equhn/image/upload/v1791266115/swayamkrushi/articles/birthday-courtyard.jpg',
  'group-homes': 'https://res.cloudinary.com/ll9equhn/image/upload/v1791266119/swayamkrushi/articles/grouphome-residents.jpg',
  'building-blocks': 'https://res.cloudinary.com/ll9equhn/image/upload/v1791791422/swayamkrushi/pfado6pu8ir2fmbrovtp.jpg',
  'bed-hotspot': 'https://res.cloudinary.com/ll9equhn/video/upload/v1791802644/swayamkrushi/mpelqvpwjkm5ks5f9hkl.jpg'
}

const DEFAULT_ARTICLE_CAPTIONS = {
  'home-of-care': 'The five-acre permanent campus of Swayamkrushi at Jawahar Nagar, Secunderabad.',
  'group-homes': 'INDEPENDENT LIVING : Group Home residents pose for a picture at a function in the Swayamkrushi campus',
  'bed-hotspot': 'Staff, students and residents together at a National Trust event.',
  'building-blocks': 'CLASS IN PROGRESS : Chavan, spl educator, explains different concepts to his students',
  'story-sowing-seeds': 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
  'story-tailoring': 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
  'story-luck-hardwork': 'GAME ON: When the going gets tough, the tough get going, that’s Srilatha for you',
  'story-15-years': '15 Years for One Word, and Then the Exhilaration!',
  'story-fifteen-years': 'MATCH THAT : Speech Therapist Babu at work in the speech therapy unit',
  'story-art-equaliser': 'DIFFERENT STROKES : Bharati handles her students with a delicate touch and a smile',
  'story-champions': 'CHAMPIONS ALL: Special Olympics athletes from Swayamkrushi bringing pride to the nation',
  'story-dairy': 'GOOD YIELD: Prabhakar and his father Papi Reddy tend to the cows',
  'story-kadiam': 'ENVIRONMENT CONSCIOUS: The Swayamkrushi campus is environment-friendly with solar generation and plenty of greenery',
  'story-encounter': 'EARLY YEARS : Manjulaa Kalyaan with a group of special educators in New Delhi',
  'story-group-homes-initiative': 'Direct Reflections: Pioneering Group Homes since 1991',
  'story-womens-empowerment': 'OPPORTUNITIES FOR WOMEN : Most of the employees in Swayamkrushi are women from neighbouring areas',
  'story-direct-speak': 'Direct Speak: Reflections on Thirty-Five Years of Service',
  'story-exercise': 'LOOSENING UP : Physio Priyadarshini supervises the physical activities of students in the physiotherapy section',
  'story-therapy-body-soul-mind': 'HEALING TOUCH: Therapy sessions nurture physical, emotional and cognitive well-being',
  'story-hard-work': 'TRUE GRIT: From weeding to teaching, Aruna has come a long way in life',
  'story-kitchen': 'THE DAILY GRIND : The kitchen hums with activity through the day',
  'story-sai-baba': 'MATTER OF FAITH: Teachers and residents gather for prayer at the Shirdi Sai Baba meditation hall',
  'story-nios': 'CLASS IN PROGRESS : Students pay rapt attention in the NIOS class',
  'story-paper-bag': 'BAGLOAD OF FUN : Trainees enjoy making paper bags and simple screen printing',
  'story-recipe-success': 'CREATIVE MIND : Even as a kid, Vishnu took to art like a fish takes to water',
  'story-covid': 'COMPACT UNIT : The Parents’ Homes are a blessing for many retired parents of children registered with Swayamkrushi',
  'story-thinking': 'THINKING AHEAD: Manjulaa Kalyaan envisioned progressive care and community support from the very start',
  'story-visa': 'GLOBAL HORIZONS: B.Ed Special Education graduates from Swayamkrushi serving across the world',
  'dare-to-dream': 'THE CENTRAL COURTYARD : A panoramic view of the central portion of the building blocks in Swayamkrushi'
}

const KNOWN_MEDIA_CAPTIONS = {
  'fcqzwernnlqv23ew5ycg': 'FUN AND FROLIC : A video collage of activities and daily life in Swayamkrushi',
  'gc9ynzrgigr3ulqvdpb8': 'DANCE & HARMONY : Special students and teachers celebrate joyful moments at Swayamkrushi',
  'tetjghumfxweag27fhi8': 'An overview... Principal Sarada speaks about the B.Ed Special Education programme',
  'ggz9gr7mcoceerqnhsxy': 'Direct from the Head.... Dr. PVB Sudhakar gives an introduction to special educator training',
  'jbx2wctpsvpjpoll0fnl': 'CLASS IN ACTION : Chavan guiding students through developmental building block exercises',
  'vcuwit1kzoa5rvnc2zee': 'THERAPY IN MOTION : Therapeutic routines and physical rehabilitation at Swayamkrushi',
  'xg9qemgyszqdhbsjymy8': 'The heart and soul of Swayamkrushi: Manjulaa Kalyaan, Founder-Director',
  'diizcur6lyalwamfkie3': 'The heart and soul of Swayamkrushi: Manjulaa Kalyaan, Founder-Director',
  'pfado6pu8ir2fmbrovtp': 'CLASS IN PROGRESS : Chavan, spl educator, explains different concepts to his students',
  'pnui7ub8rucjkivunlmr': 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
  'wiucyh179ols5xikxett': 'READY FOR SHOPPING: A variety of jute bags produced by the trainees',
  'puvccdjlbmj6bdxcnzlw': 'EARLY YEARS : Manjulaa Kalyaan with a group of special educators in New Delhi',
  'brmtve6ssso8s704wujs': 'UNSOLVED MYSTERY: The life size statue of Shirdi Sai Baba just landed at the doorstep of Swayamkrushi one day',
  'matnazsisdrwpl9z52tj': 'CREATIVE MIND : Even as a kid, Vishnu took to art like a fish takes to water',
  'ap3zcgue1dffcky0zi42': 'GAME ON: When the going gets tough, the tough get going, that’s Srilatha for you',
  'wn5syoftkcqlvpod62ar': 'KITCHEN ARMY : The kitchen staff take a little time off to strike a pose',
  'ugi3idv05bq2piv8iv1w': 'GLITTERING : The spacious and clean dining area',
  'nqwhfo6urobqrpobckwh': 'THICK FOLIAGE: A rooftop view of the greenery around the Swayamkrushi campus',
  'hpbjhgf6vp8z8jmdteqk': 'THE ‘ADDA’: The mango and other fruit bearing trees provide the perfect setting for a break or lunch',
  'wd8sh8igljtsqsgecuni': 'MILK APLENTY: A view of the cow shed in Swayamkrushi',
  'women_empowerment': 'OPPORTUNITIES FOR WOMEN : Most of the employees in Swayamkrushi are women from neighbouring areas',
  'sccg3aspnqcdfr2rln1s': 'SOUND AND IMAGE: Babu coaxes a student to identify and say aloud the image seen',
  'yzzazpi9okaij94b1vzm': 'STIRRING CREATIVITY: Bharathi explains different strokes in her class',
  'r6zpqdcznwl1lc4ojrbp': 'EXPENDING ENERGY: A student goes through the motions of static cycling',
  'ndf9pyzwaqdazpqyi2g9': 'TRUE GRIT: From weeding to teaching, Aruna has come a long way in life',
  'wbke5nydefsld86sldf9': 'SCISSOR CUT: Maheshwari keeps a watchful eye as a vocational trainee cuts paper to size',
  'yaipnhkf9rbuey2fws4u': 'TIME FOR TEST: Suhasini gets ready to check the academic levels of her students',
  'cmidk3v6mcn5vcpgnkix': 'RELIEVED AND HAPPY: Chandrika and Purushottama Rao strike a happy pose in front of their unit in the Parents’ Homes section',
  'mja7wzprk2cszn0jx2bb': 'THE CENTRAL COURTYARD : A panoramic view of the central portion of the building blocks in Swayamkrushi',
  'mmxvk0i2ovnthwmuem6t': 'THINKING AHEAD: Manjulaa Kalyaan envisioned progressive care and community support from the very start'
}

const getKnownCaption = (url) => {
  if (!url || typeof url !== 'string') return ''
  for (const [key, caption] of Object.entries(KNOWN_MEDIA_CAPTIONS)) {
    if (url.includes(key)) return caption
  }
  return ''
}

const DEFAULT_ARTICLE_IMAGES = {
  'home-of-care': [
    {
      url: 'https://res.cloudinary.com/ll9equhn/image/upload/v1791531289/swayamkrushi/xg9qemgyszqdhbsjymy8.jpg',
      caption: '',
      alt: "VISIONARY: Swayamkrushi is a manifestation of Manjulaa Kalyaan's dream to care for and rehabilitate persons with intellectual disabilities",
      type: 'image',
      placement: 'right',
      size: 'small',
      afterHeading: 'The heart and soul of Swayamkrushi'
    }
  ],
  'story-sowing-seeds': [
    {
      url: 'https://res.cloudinary.com/ll9equhn/image/upload/v1791530115/swayamkrushi/pnui7ub8rucjkivunlmr.jpg',
      caption: 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
      alt: 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
      type: 'image'
    },
    {
      url: 'https://res.cloudinary.com/ll9equhn/image/upload/v1791530141/swayamkrushi/wiucyh179ols5xikxett.jpg',
      caption: 'Assorted eco-friendly jute and cotton bags created by the students',
      alt: 'Handcrafted eco-friendly cotton and jute bags produced by Swayamkrushi trainees',
      type: 'image'
    }
  ],
  'story-tailoring': [
    {
      url: 'https://res.cloudinary.com/ll9equhn/image/upload/v1791530115/swayamkrushi/pnui7ub8rucjkivunlmr.jpg',
      caption: 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
      alt: 'Y Lalitha Kumari guiding special students at the sewing machines in Swayamkrushi',
      type: 'image'
    },
    {
      url: 'https://res.cloudinary.com/ll9equhn/image/upload/v1791530141/swayamkrushi/wiucyh179ols5xikxett.jpg',
      caption: 'Assorted eco-friendly jute and cotton bags created by the students',
      alt: 'Handcrafted eco-friendly cotton and jute bags produced by Swayamkrushi trainees',
      type: 'image'
    }
  ]
}

const cloudinaryPublicId = (url) => {
  if (!url || typeof url !== 'string') return ''
  const cleaned = url.trim().split('?')[0].split('#')[0].toLowerCase()
  const withVersion = cleaned.match(/\/(?:v\d+\/)(.+?)(?:\.[a-z0-9]+)?$/i)
  if (withVersion?.[1]) return withVersion[1]
  const uploadPath = cleaned.match(/\/upload\/(?:(?:[^/]+\/)*?)(?:v\d+\/)?(.+?)(?:\.[a-z0-9]+)?$/i)
  if (uploadPath?.[1]) return uploadPath[1].replace(/^(?:[a-z0-9_,.:-]+\/)+/i, '')
  return cleaned
}

const isSameImage = (u1, u2) => {
  if (!u1 || !u2) return false
  const a = u1.trim().toLowerCase()
  const b = u2.trim().toLowerCase()
  if (a === b) return true
  const matchA = a.match(/\/v\d+\/([^.?#]+)/)
  const matchB = b.match(/\/v\d+\/([^.?#]+)/)
  if (matchA && matchB && matchA[1] === matchB[1]) return true
  const idA = cloudinaryPublicId(a)
  const idB = cloudinaryPublicId(b)
  if (idA && idB && idA === idB) return true
  return false
}

const DEFAULT_COMMITTEE_MEMBERS = [
  {
    id: 'manjulaa-kalyaan',
    name: 'Dr. Manjulaa Kalyaan',
    role: 'Founder Director',
    roleCategory: 'Founder',
    designation: 'Founder Director',
    credentials: 'Four-time National Award Winner · RCI Nominated Expert',
    badge: 'FOUNDER DIRECTOR',
    colorTheme: 'burgundy',
    image: '',
    bio: 'Visionary special educator who established Swayamkrushi in 1991. Starting with two girls in a rented flat, Dr. Kalyaan built South India’s premier model group homes, a five-acre permanent campus, and an affiliated B.Ed Special Education collegiate institution.',
    tags: ['Founded 1991', '4x National Awardee', 'Group Homes Pioneer', 'B.Ed Institution'],
    initials: 'MK',
    order: 1
  },
  {
    id: 'chenna-saratbabu',
    name: 'Dr. Chenna Saratbabu',
    role: 'Patron',
    roleCategory: 'Patron',
    designation: 'Patron',
    credentials: 'Advocate Supreme Court BAR · President of Blind Cricket for Andhra Pradesh State Board',
    badge: 'PATRON',
    colorTheme: 'gold',
    image: '',
    bio: 'Eminent constitutional jurist and advocate at the Supreme Court Bar. Dr. Saratbabu is a dedicated champion of disability rights and sports inclusion, leading the Blind Cricket Association of Andhra Pradesh State Board and offering long-standing legal patronage to Swayamkrushi.',
    tags: ['Supreme Court BAR', 'President, AP Blind Cricket', 'Legal Patron'],
    initials: 'CS',
    order: 2
  },
  {
    id: 'jayaram-reddy',
    name: 'Mr. A. Jayaram Reddy',
    role: 'President',
    roleCategory: 'Presidency',
    designation: 'President',
    credentials: 'Civic Leader & Institutional Administrator',
    badge: 'PRESIDENT',
    colorTheme: 'indigo',
    image: '',
    bio: 'Seasoned administrator steering organizational compliance, community relations, and sustainable infrastructure programs for the organization.',
    tags: ['Policy Governance', 'Infrastructure', 'Community Relations'],
    initials: 'JR',
    order: 3
  },
  {
    id: 'bhanoji-rao',
    name: 'Bhanoji Rao AVSM VSM (Retd)',
    role: 'Vice President',
    roleCategory: 'Presidency',
    designation: 'Vice President',
    credentials: 'Ati Vishisht Seva Medal (AVSM) · Vishisht Seva Medal (VSM)',
    badge: 'VICE PRESIDENT',
    colorTheme: 'burgundy',
    image: '',
    bio: 'Decorated military commander and recipient of the prestigious presidential AVSM and VSM honors. Providing highest-standard ethical stewardship, national outreach, and institutional mentorship.',
    tags: ['AVSM & VSM Recipient', 'Military Veteran', 'Ethical Governance'],
    initials: 'BR',
    order: 4
  },
  {
    id: 't-suresh',
    name: 'Mr. T. Suresh',
    role: 'Secretary',
    roleCategory: 'Secretariat',
    designation: 'Secretary',
    credentials: 'Group Captain',
    badge: 'SECRETARY',
    colorTheme: 'indigo',
    image: '',
    bio: 'Distinguished defense veteran bringing organizational rigor, statutory governance, and operational precision to the Managing Committee secretariat.',
    tags: ['Group Captain Retd', 'Secretariat Admin', 'Statutory Compliance'],
    initials: 'TS',
    order: 5
  },
  {
    id: 'ram-prasad-talluri',
    name: 'Mr. Ram Prasad Talluri',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Philanthropist & Institutional Leader',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Providing strategic executive governance, corporate partnerships, and philanthropic support to advance Swayamkrushi’s campus expansion and rehabilitation programs.',
    tags: ['Executive Governance', 'Philanthropy', 'Institutional Growth'],
    initials: 'RT',
    order: 6
  },
  {
    id: 'satyanarayana-murthy',
    name: 'Capt. Varanasi Satyanarayana Murthy',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Master Mariner & Veteran Administrator',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Brings disciplined operational governance, administrative expertise, and crisis management leadership to Swayamkrushi’s residential welfare and daily campus routines.',
    tags: ['Master Mariner', 'Campus Operations', 'Welfare Management'],
    initials: 'VM',
    order: 7
  },
  {
    id: 'malleswari-bandaru',
    name: 'Dr. Malleswari Bandaru',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Academic & Healthcare Consultant',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Provides specialized clinical and therapeutic insights, supporting special educators in curating psychological and adaptive learning protocols for residents.',
    tags: ['Healthcare Advisory', 'Special Education', 'Clinical Support'],
    initials: 'MB',
    order: 8
  },
  {
    id: 's-jayram',
    name: 'Mr. S. Jayram',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Community Outreach & Vocational Specialist',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Facilitates community engagement, family counseling networks, and vocational workshops to help young adults transition smoothly into workplace employment.',
    tags: ['Vocational Outreach', 'Family Support', 'Trainee Placement'],
    initials: 'SJ',
    order: 9
  },
  {
    id: 'b-suresh-kumar',
    name: 'Mr. B. Suresh Kumar',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Advocate',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Practicing advocate managing legal compliance, statutory filings, society trust matters, and safeguarding the rights and legal protections of the trainees and residents.',
    tags: ['Advocate & Legal Counsel', 'Rights Advocacy', 'Regulatory Compliance'],
    initials: 'SK',
    order: 10
  },
  {
    id: 'k-jayalakshmi',
    name: 'Mrs. K. Jayalakshmi',
    role: 'Committee Member',
    roleCategory: 'Executive',
    designation: 'Committee Member',
    credentials: 'Residential Welfare & Vocational Mentorship',
    badge: 'COMMITTEE MEMBER',
    colorTheme: 'slate',
    image: '',
    bio: 'Champions daily quality of life in the group homes, arts-and-crafts training, and compassionate residential mentorship for residents with intellectual disabilities.',
    tags: ['Group Home Care', 'Vocational Crafts', 'Resident Welfare'],
    initials: 'KJ',
    order: 11
  }
]

const DEFAULT_MEDIA_ARTICLES = [
  {
    id: 'deccan-chronicle-epaper-2026-11-17',
    title: 'Deccan Chronicle E-Paper: Swayamkrushi in Focus',
    outlet: 'Deccan Chronicle',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'E-Paper & Print',
    badge: 'DECCAN CHRONICLE E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'Deccan Chronicle e-paper edition featuring coverage of Swayamkrushi’s work and celebrations.',
    readTime: 'E-Paper Edition',
    tags: ['Deccan Chronicle', 'E-Paper', 'Hyderabad', 'Swayamkrushi'],
    articleUrl: 'https://share.google/6xjNHQ8PHIW1ejbVX',
    featured: true,
    order: -4
  },
  {
    id: 'hindu-former-vp-youth-social-initiatives-2026-11-16',
    title: 'Former VP Urges Youth to Take Part in Meaningful Social Initiatives',
    outlet: 'The Hindu',
    outletType: 'Digital & Magazines',
    date: '16/11/2026',
    category: 'Digital Press',
    badge: 'THE HINDU',
    image: '',
    isClipping: false,
    excerpt: 'Former Vice-President M. Venkaiah Naidu urges youth to join meaningful social initiatives at Swayamkrushi’s Coral Jubilee, as Minister Seethakka visits the campus.',
    readTime: '3 min read',
    tags: ['The Hindu', 'Venkaiah Naidu', 'Seethakka', 'Coral Jubilee'],
    articleUrl: 'https://www.thehindu.com/news/cities/Hyderabad/former-vp-urges-youth-to-take-part-in-meaningful-social-initiatives/article71708164.ece',
    featured: true,
    order: -3
  },
  {
    id: 'telangana-today-epaper-2026-11-17',
    title: 'Telangana Today E-Paper: Hyderabad Edition Coverage',
    outlet: 'Telangana Today',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'E-Paper & Print',
    badge: 'TELANGANA TODAY E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'Telangana Today Hyderabad e-paper edition covering Swayamkrushi and related community initiatives.',
    readTime: 'E-Paper Edition',
    tags: ['Telangana Today', 'E-Paper', 'Hyderabad', 'Swayamkrushi'],
    articleUrl: 'https://epaper.telanganatoday.com/article/Hyderabad?OrgId=1711b08436b1&imageview=1&standalone=1&device=mobile',
    featured: true,
    order: -2
  },
  {
    id: 'fpj-international-epaper-2026-11-17',
    title: 'FPJ International E-Paper: Swayamkrushi Coverage',
    outlet: 'Free Press Journal International',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'E-Paper & Print',
    badge: 'FPJ INTERNATIONAL',
    image: '',
    isClipping: false,
    excerpt: 'Free Press Journal International e-paper edition featuring Swayamkrushi’s work and celebrations.',
    readTime: 'E-Paper PDF',
    tags: ['FPJ', 'Free Press Journal', 'E-Paper', 'International'],
    articleUrl: '/media-buzz/fpj-international-epaper-2026-11-17.pdf',
    featured: true,
    order: -1
  },
  {
    id: 'metro-india-epaper-2026-11-17',
    title: 'Metro India E-Paper: Main Edition Coverage',
    outlet: 'Metro India',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'E-Paper & Print',
    badge: 'METRO INDIA E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'Metro India main edition e-paper coverage of Swayamkrushi and related Hyderabad news.',
    readTime: 'E-Paper Edition',
    tags: ['Metro India', 'E-Paper', 'Hyderabad', 'Swayamkrushi'],
    articleUrl: 'https://epaper.metroindia.net/MainEdition?eid=1&edate=17/11/2026&pgid=9424&device=mobile&view=0&sedId=0&uemail=',
    featured: true,
    order: 0
  },
  {
    id: 'deccan-chronicle-35-years',
    title: 'Swayamkrushi Marks 35 Years Of Empowering Persons With Disabilities',
    outlet: 'Deccan Chronicle',
    outletType: 'Digital & Magazines',
    date: 'August 2026',
    category: 'Digital Press',
    badge: 'DECCAN CHRONICLE',
    image: '',
    isClipping: false,
    excerpt: 'Deccan Chronicle spotlights Swayamkrushi’s milestone 35th anniversary, celebrating more than three decades of pioneering residential care, vocational skill building, and dedicated support for persons with intellectual disabilities.',
    readTime: '3 min read',
    tags: ['Deccan Chronicle', '35 Years', 'Milestone Celebration', 'Special Education'],
    articleUrl: 'https://www.deccanchronicle.com/southern-states/telangana/swayamkrushi-marks-35-years-of-empowering-persons-with-disabilities-1975055',
    featured: true,
    order: 1
  },
  {
    id: 'telangana-today-35-years',
    title: 'Swayamkrushi Marks 35 Years of Empowering Persons with Intellectual Disabilities',
    outlet: 'Telangana Today',
    outletType: 'Digital & Magazines',
    date: 'August 2026',
    category: 'Online Edition',
    badge: 'TELANGANA TODAY',
    image: '',
    isClipping: false,
    excerpt: 'Telangana Today spotlights the 35th-anniversary celebration of Swayamkrushi, highlighting the school, women’s group homes, and university-affiliated collegiate institution empowering persons with intellectual disabilities.',
    readTime: '4 min read',
    tags: ['Telangana Today', '35 Years', 'Hyderabad', 'Special Education'],
    articleUrl: 'https://telanganatoday.com/swayamkrushi-marks-35-years-of-empowering-persons-with-intellectual-disabilities',
    featured: true,
    order: 2
  },
  {
    id: 'newsmeter-classrooms-to-careers',
    title: 'From Classrooms to Careers, Hyderabad’s Swayamkrushi Has Been Empowering Lives for Over 3 Decades',
    outlet: 'NewsMeter',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'In-Depth Feature',
    badge: 'FEATURE STORY',
    image: '',
    isClipping: false,
    excerpt: 'A comprehensive investigation into how Swayamkrushi nurtures children with intellectual challenges into self-reliant adults equipped with job skills, emotional independence, and dignified careers across corporate and creative fields.',
    readTime: '5 min read',
    tags: ['NewsMeter', 'Career Transitions', 'Vocational Training', '3 Decades'],
    articleUrl: 'https://newsmeter.in/hyderabad/from-classrooms-to-careers-hyderabads-swayamkrushi-has-been-empowering-lives-for-over-3-decades-772608',
    featured: true,
    order: 3
  },
  {
    id: 'eenadu-clipping-abhinandaneeyam-2026-11-17',
    title: "'స్వయంకృషి' అభినందనీయం",
    outlet: 'Eenadu',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Telugu Clipping',
    badge: 'EENADU',
    image: '',
    isClipping: true,
    excerpt: 'ఈనాడు కథనం: జవహర్‌నగర్‌లో స్వయంకృషి 35వ వార్షికోత్సవం — విద్యార్థుల సాంస్కృతిక ప్రదర్శనలు, ఉపాధ్యాయులకు పురస్కారాలు.',
    readTime: 'Telugu Clipping',
    tags: ['Eenadu', 'Coral Jubilee', 'Telugu Clipping', 'Hyderabad'],
    articleUrl: '',
    featured: true,
    order: -20
  },
  {
    id: 'eenadu-clipping-equal-opportunities-2026-11-17',
    title: 'మానసిక దివ్యాంగులకు సమాన అవకాశాలు కల్పించాలి',
    outlet: 'Eenadu',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Telugu Clipping',
    badge: 'EENADU',
    image: '',
    isClipping: true,
    excerpt: 'ఈనాడు కథనం: మాజీ ఉపరాష్ట్రపతి వెంకయ్య నాయుడు వర్చువల్‌గా మాట్లాడుతూ, మంత్రి సీతక్క హాజరై స్వయంకృషి 35వ వార్షికోత్సవాన్ని ఘనంగా నిర్వహించారు.',
    readTime: 'Telugu Clipping',
    tags: ['Eenadu', 'Venkaiah Naidu', 'Seethakka', 'Telugu Clipping'],
    articleUrl: '',
    featured: true,
    order: -19
  },
  {
    id: 'eenadu-clipping-rare-gift-2026-11-17',
    title: 'అనితర సేవకు.. అరుదైన బహుమతి',
    outlet: 'Eenadu',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Telugu Clipping',
    badge: 'EENADU',
    image: '',
    isClipping: true,
    excerpt: 'ఈనాడు కథనం: కల్నల్ కుమార్ స్వయంకృషి వ్యవస్థాపకురాలు మంజులా కల్యాణ్‌కు అరుదైన జాతీయ పతాకాన్ని బహుమతిగా అందజేశారు.',
    readTime: 'Telugu Clipping',
    tags: ['Eenadu', 'Manjulaa Kalyaan', 'Telugu Clipping', 'Hyderabad'],
    articleUrl: '',
    featured: true,
    order: -18
  },
  {
    id: 'eenadu-online-equal-opportunities-2026-11-17',
    title: 'మానసిక దివ్యాంగులకు సమాన అవకాశాలు కల్పించాలి',
    outlet: 'Eenadu',
    outletType: 'Digital & Magazines',
    date: '17/11/2026',
    category: 'Regional Press',
    badge: 'EENADU ONLINE',
    image: '',
    isClipping: false,
    excerpt: 'ఈనాడు ఆన్‌లైన్ కథనం: మాజీ ఉపరాష్ట్రపతి వెంకయ్య నాయుడు స్వయంకృషి 35వ వార్షికోత్సవంలో మానసిక దివ్యాంగులకు సమాన అవకాశాలు కల్పించాలని పిలుపునిచ్చారు.',
    readTime: 'Telugu Online',
    tags: ['Eenadu', 'Online', 'Venkaiah Naidu', 'Hyderabad'],
    articleUrl: 'https://www.eenadu.net/telugu-news/districts/hyderabad-news/529/126208783',
    featured: true,
    order: -17
  },
  {
    id: 'sakshi-clipping-seethakka-2026-11-17',
    title: "'స్వయం కృషి' సేవలు ఆదర్శనీయం : మంత్రి సీతక్క",
    outlet: 'Sakshi',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Telugu Clipping',
    badge: 'SAKSHI',
    image: '',
    isClipping: true,
    excerpt: 'సాక్షి కథనం: మంత్రి సీతక్క స్వయంకృషి సేవలను ఆదర్శనీయమని అభినందించారు — 35వ కోరల్ జూబ్లీ వేడుకలు.',
    readTime: 'Telugu Clipping',
    tags: ['Sakshi', 'Seethakka', 'Telugu Clipping', 'Coral Jubilee'],
    articleUrl: '',
    featured: true,
    order: -16
  },
  {
    id: 'mana-telangana-epaper-2026-11-17',
    title: 'Mana Telangana E-Paper: Hyderabad Edition',
    outlet: 'Mana Telangana',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Regional Press',
    badge: 'MANA TELANGANA E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'మన తెలంగాణ హైదరాబాద్ ఎడిషన్ ఈ-పేపర్ కథనం: స్వయంకృషి 35వ వార్షికోత్సవం సంబంధిత కవరేజ్.',
    readTime: 'Telugu E-Paper',
    tags: ['Mana Telangana', 'E-Paper', 'Hyderabad', 'Telugu'],
    articleUrl: 'https://epaper.manatelangana.news/reader/4221753/HYDERABAD/17-11-2026/page/3/2/rw',
    featured: true,
    order: -15
  },
  {
    id: 'netram-clipping-venkaiah-2026-11-17',
    title: 'యువత సామాజిక సేవా కార్యక్రమాల్లో పాల్గొనాలి — వెంకయ్య నాయుడు పిలుపు',
    outlet: 'Netram',
    outletType: 'Print & Newspapers',
    date: '17/11/2026',
    category: 'Telugu Clipping',
    badge: 'NETRAM',
    image: '',
    isClipping: true,
    excerpt: 'నేత్రం కథనం: మాజీ ఉపరాష్ట్రపతి వెంకయ్య నాయుడు యువతను సామాజిక సేవలో పాల్గొనాలని పిలుపునిచ్చారు — స్వయంకృషి 35 ఏళ్ల వేడుకలు.',
    readTime: 'Telugu Clipping',
    tags: ['Netram', 'Venkaiah Naidu', 'Telugu Clipping', 'Coral Jubilee'],
    articleUrl: '',
    featured: true,
    order: -14
  },
  {
    id: 'mana-telangana-35-years',
    title: 'Mana Telangana: 35 ఏళ్ల స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Mana Telangana',
    outletType: 'Print & Newspapers',
    date: '04/08/2026',
    category: 'Regional Press',
    badge: 'MANA TELANGANA E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'మన తెలంగాణ దినపత్రిక కథనం: మూడున్నర దశాబ్దాల పాటు మేధో వైకల్యం కలిగిన వ్యక్తుల విద్య, జీవనోపాధి, సాధికారతకు విశేష కృషి చేస్తున్న స్వయంకృషి సంస్థ ప్రస్థానం.',
    readTime: 'Telugu E-Paper',
    tags: ['Mana Telangana', '35 Years', 'Telugu E-Paper', 'Hyderabad'],
    articleUrl: 'https://epaper.manatelangana.news/4183407/HYDERABAD/04-08-2026#issue/4/2',
    featured: false,
    order: 4
  },
  {
    id: 'telangana-today-epaper-35-years',
    title: 'Artist who paints with elbow stumps',
    outlet: 'Telangana Today',
    outletType: 'Print & Newspapers',
    date: 'August 2026',
    category: 'E-Paper & Print',
    badge: 'TELANGANA TODAY E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'Telangana Today print & e-paper edition feature on Swayamkrushi’s 35th milestone, celebrating founder Manjulaa Kalyaan and the journey of special education in Secunderabad.',
    readTime: 'E-Paper Edition',
    tags: ['Telangana Today', 'E-Paper', 'Hyderabad District', 'Special Education'],
    articleUrl: 'https://epaper.telanganatoday.com/article/Hyderabad?OrgId=30830d8e731&imageview=1&standalone=1&device=desktop',
    featured: false,
    order: 5
  },
  {
    id: 'newsmeter-bharati-saini-art',
    title: 'Art Without Limits: Uttarakhand Artist Bharati Saini Turns Elbow Stumps into Tools for Painting',
    outlet: 'NewsMeter',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Fine Arts & Inclusion',
    badge: 'HUMAN IMPACT',
    image: '',
    isClipping: false,
    excerpt: 'An inspiring profile on artist Bharati Saini, who triumphed over adversity to produce breathtaking paintings, highlighting the boundless creative potential fostered within the Swayamkrushi family.',
    readTime: '4 min read',
    tags: ['Fine Arts', 'Inspiring Story', 'NewsMeter', 'Creative Vocational'],
    articleUrl: 'https://newsmeter.in/lifestyle/art-without-limits-uttarakhand-artist-bharati-saini-turns-elbow-stumps-into-tools-for-painting-774531',
    featured: false,
    order: 6
  },
  {
    id: 'sakshi-hyderabad-district',
    title: 'Sakshi Hyderabad District Edition: 35 ఏళ్ల స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Sakshi Telugu Daily',
    outletType: 'Print & Newspapers',
    date: '09/08/2026',
    category: 'Regional Press',
    badge: 'SAKSHI E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'సాక్షి హైదరాబాద్ ఎడిషన్ కథనం: మూడున్నర దశాబ్దాలుగా మానసిక వికలాంగుల వికాసం, విద్యాబోధన, జీవనోపాధి కల్పిస్తున్న స్వయంకృషి సంస్థ సేవలు ఆదర్శనీయం.',
    readTime: 'Telugu E-Paper',
    tags: ['Sakshi Daily', 'Telugu E-Paper', 'District Edition', 'Residential Care'],
    articleUrl: 'https://epaper.sakshi.com/login/loginpage?ReturnUrl=%2fHyderabad_Main%3feid%3d123%26edate%3d09%2f08%2f2026%26pgid%3d916473%26device%3dmobile%26view%3d0%26sedId%3d0%26uemail%3d&eid=123&edate=09/08/2026&pgid=916473&device=mobile&view=0&sedId=0&uemail=',
    featured: false,
    order: 7
  },
  {
    id: 'hindu-35-years-milestone',
    title: 'NGO Celebrates 35 Years of Serving Persons with Intellectual Disabilities',
    outlet: 'The Hindu',
    outletType: 'Print & Newspapers',
    date: 'August 2026',
    category: 'Newspaper Clipping',
    badge: 'THE HINDU SPOTLIGHT',
    image: '',
    isClipping: true,
    excerpt: 'Swayamkrushi, a Hyderabad-based non-profit organisation working for persons with intellectual disabilities, is celebrating 35 years of service with a focus on education, vocational training and independent living. Founder Manjulaa Kalyaan was felicitated by dignitaries.',
    readTime: 'Newspaper Report',
    tags: ['The Hindu', '35th Anniversary', 'Founder Felicitation', 'Special Education'],
    articleUrl: 'https://share.google/YhznuCLOlokk6iVY6',
    featured: true,
    order: 8
  },
  {
    id: 'eenadu-epaper-2026-10-10',
    title: 'Eenadu E-Paper: 35 ఏళ్ల స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Eenadu Telugu Daily',
    outletType: 'Print & Newspapers',
    date: '10/10/2026',
    category: 'Telugu Clipping',
    badge: 'EENADU TELUGU DAILY',
    image: '',
    isClipping: true,
    excerpt: 'ఈనాడు దినపత్రిక కథనం: మేధో వైకల్యం కలిగిన వ్యక్తుల సాధికారత, విద్యాబోధన, జీవనోపాధి మరియు సంరక్షణకు విశేష కృషి చేస్తున్న స్వయంకృషి సంస్థ ప్రస్థానం.',
    readTime: 'Telugu Clipping',
    tags: ['Eenadu', 'Telugu E-Paper', 'Regional Press', 'Special Education'],
    articleUrl: 'https://epaper.eenadu.net/Home/Index?date=10/10/2026&eid=239&pid=3613532',
    featured: false,
    order: 9
  },
  {
    id: 'ninadam-telangana-2026-10-10',
    title: 'Ninadam Telangana: స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Ninadam News',
    outletType: 'Print & Newspapers',
    date: '10/10/2026',
    category: 'Regional Press',
    badge: 'NINADAM E-PAPER',
    image: '',
    isClipping: false,
    excerpt: 'నినాదం తెలంగాణ దినపత్రిక కథనం: ప్రత్యేక అవసరాలు గల వ్యక్తుల అభ్యున్నతి, సంరక్షణ మరియు జీవనోపాధి కల్పిస్తున్న స్వయంకృషి సంస్థ విశేష సేవా కథనం.',
    readTime: 'Telugu E-Paper',
    tags: ['Ninadam News', 'Telugu E-Paper', 'Telangana', 'Community Care'],
    articleUrl: 'https://epaper.ninadamnews.com/paper.php?date=2026-10-10&edition=80',
    featured: false,
    order: 10
  },
  {
    id: 'andhra-prabha-rangareddy-2026-10-10',
    title: 'Andhra Prabha Rangareddy Edition: స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Andhra Prabha',
    outletType: 'Print & Newspapers',
    date: '10/10/2026',
    category: 'Telugu Clipping',
    badge: 'ANDHRA PRABHA',
    image: '',
    isClipping: true,
    excerpt: 'ఆంధ్రప్రభ రంగారెడ్డి జిల్లా ఎడిషన్ కథనం: మేధోపరమైన సవాళ్లు ఉన్న వ్యక్తులకు విద్యాబోధన, వృత్తి శిక్షణ మరియు పునరావాస సేవలందిస్తున్న స్వయంకృషి సంస్థ ప్రస్థానం.',
    readTime: 'Telugu Clipping',
    tags: ['Andhra Prabha', 'Rangareddy District', 'Telugu E-Paper', 'Vocational Training'],
    articleUrl: 'https://epaper.prabhanews.com/viewer/?date=2026-10-10&section=Telangana+Districts&edition=Rangareddy&page=2',
    featured: false,
    order: 11
  },
  {
    id: 'andhra-jyothy-uppal-malkajgiri-2026-10-10',
    title: 'Andhra Jyothy Uppal-Malkajgiri Edition: స్వయంకృషి సేవా ప్రస్థానం',
    outlet: 'Andhra Jyothy',
    outletType: 'Print & Newspapers',
    date: '10/10/2026',
    category: 'Telugu Clipping',
    badge: 'ANDHRA JYOTHY',
    image: '',
    isClipping: true,
    excerpt: 'ఆంధ్రజ్యోతి ఉప్పల్-మల్కాజ్‌గిరి ఎడిషన్ కథనం: మూడున్నర దశాబ్దాలుగా మానసిక వికలాంగుల వికాసం, విద్యాబోధన, సంరక్షణ మరియు జీవనోపాధి కల్పిస్తున్న స్వయంకృషి సంస్థ.',
    readTime: 'Telugu Clipping',
    tags: ['Andhra Jyothy', 'Uppal Malkajgiri', 'Telugu E-Paper', 'Special Education'],
    articleUrl: 'https://epaper.andhrajyothy.com/Hyd_Uppal_Malkajgiri?eid=122&edate=10/10/2026&pgid=1524855&device=desktop&view=3',
    featured: false,
    order: 12
  },
  {
    id: 'aadab-hyderabad-purple-day-2026-03-27',
    title: 'ఎపిలెప్సీ(మూర్ఛ)పై అపోహలను తొలగించాలి',
    outlet: 'Aadab Hyderabad',
    outletType: 'Print & Newspapers',
    date: '27/03/2026',
    category: 'Telugu Clipping',
    badge: 'AADAB HYDERABAD',
    image: '',
    isClipping: true,
    excerpt: 'ఆదాబ్ హైదరాబాద్ కథనం: పర్పుల్ డే సందర్భంగా స్వయంకృషి వ్యవస్థాపకురాలు డా. మంజులా కళ్యాణ్ ఎపిలెప్సీపై అపోహలు తొలగించాలని పిలుపునిచ్చారు.',
    readTime: 'Telugu Clipping',
    tags: ['Aadab Hyderabad', 'Purple Day', 'Epilepsy Awareness', 'Telugu E-Paper'],
    articleUrl: 'https://epaper.aadabhyderabad.in/',
    featured: false,
    order: 20
  },
  {
    id: 'nijam-cheputham-purple-day-2026-03-27',
    title: 'ఎపిలెప్సీ(మూర్ఛ)పై అపోహలను తొలగించాలి',
    outlet: 'Nijam Cheputham',
    outletType: 'Print & Newspapers',
    date: '27/03/2026',
    category: 'Telugu Clipping',
    badge: 'NIJAM CHEPUTHAM',
    image: '',
    isClipping: true,
    excerpt: 'నిజం చెబుతాం కథనం: సోమాజిగూడ ప్రెస్ క్లబ్‌లో పర్పుల్ డే అవగాహన కార్యక్రమం — స్వయంకృషి ద్వారా ఎపిలెప్సీ బాధితులకు సమగ్ర సహకారం.',
    readTime: 'Telugu Clipping',
    tags: ['Nijam Cheputham', 'Purple Day', 'Epilepsy Awareness', 'Telugu E-Paper'],
    articleUrl: 'https://epaper.nijamnews.in/clip/154307',
    featured: false,
    order: 21
  },
  {
    id: 'iview-news-purple-day-2026-03-27',
    title: 'ఎపిలెప్సీ (మూర్ఛ)పై అపోహలను తొలగించాలి',
    outlet: 'iView News',
    outletType: 'Print & Newspapers',
    date: '27/03/2026',
    category: 'Telugu Clipping',
    badge: 'IVIEW NEWS',
    image: '',
    isClipping: true,
    excerpt: 'iవ్యూ న్యూస్ కథనం: పర్పుల్ డే సందర్భంగా స్వయంకృషి నిర్వహించిన ఎపిలెప్సీ అవగాహన కార్యక్రమం మరియు PurpleDay.org.in వెబ్‌సైట్ ప్రారంభం.',
    readTime: 'Telugu Clipping',
    tags: ['iView News', 'Purple Day', 'Epilepsy Awareness', 'Telugu E-Paper'],
    articleUrl: 'https://epaper.iviewnews.in',
    featured: false,
    order: 22
  },
  {
    id: 'andhra-prabha-purple-day-2026-03-27',
    title: 'మూర్ఛ వ్యాధిపై అపోహలు తొలగించాలి',
    outlet: 'Andhra Prabha',
    outletType: 'Print & Newspapers',
    date: '27/03/2026',
    category: 'Telugu Clipping',
    badge: 'ANDHRA PRABHA',
    image: '',
    isClipping: true,
    excerpt: 'ఆంధ్రప్రభ కథనం: ఖైరతాబాద్ — డా. మంజులా కళ్యాణ్ పర్పుల్ డే సందర్భంగా ఎపిలెప్సీపై అపోహలు తొలగించాలని పిలుపునిచ్చారు.',
    readTime: 'Telugu Clipping',
    tags: ['Andhra Prabha', 'Purple Day', 'Epilepsy Awareness', 'Telugu E-Paper'],
    articleUrl: 'https://epaper.prabhanews.com',
    featured: false,
    order: 23
  },
  {
    id: 'purple-day-epilepsy-awareness-video',
    title: 'Purple Day Epilepsy Awareness — Swayamkrushi',
    outlet: 'Swayamkrushi Media',
    outletType: 'Digital & Magazines',
    date: 'March 2026',
    category: 'Video Coverage',
    badge: 'VIDEO',
    image: '',
    video: '/media-buzz/purple-day-epilepsy-awareness-2026.mp4',
    isClipping: false,
    excerpt: 'Video coverage from Swayamkrushi’s Purple Day epilepsy awareness programme.',
    readTime: 'Video',
    tags: ['Purple Day', 'Epilepsy Awareness', 'Video', 'Swayamkrushi'],
    articleUrl: '',
    featured: false,
    order: 99
  },
  {
    id: 'tv9-coral-jubilee-celebrations',
    title: 'Swayamkrushi - Coral Jubilee Celebrations',
    outlet: 'TV9',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'VIDEO',
    image: '',
    video: '/media-buzz/tv9-coral-jubilee-celebrations.mp4',
    isClipping: false,
    excerpt: 'TV9 coverage of Swayamkrushi Coral Jubilee celebrations.',
    readTime: 'Video',
    tags: ['TV9', 'Coral Jubilee', 'Video', 'Swayamkrushi'],
    articleUrl: '',
    featured: true,
    order: 100
  },
  {
    id: 'youtube-abn-seethakka',
    title: 'Minister Seethakka Visited Swayamkrushi Organization in Jawaharnagar | Hyderabad',
    outlet: 'ABN Telugu',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'YOUTUBE',
    image: '',
    video: 'https://www.youtube.com/watch?v=PWe1PCnOCdM',
    isClipping: false,
    excerpt: 'ABN Telugu reports on Minister Seethakka’s visit to the Swayamkrushi organisation in Jawaharnagar, Hyderabad.',
    readTime: 'YouTube',
    tags: ['YouTube', 'ABN Telugu', 'Seethakka', 'Hyderabad'],
    articleUrl: 'https://youtu.be/PWe1PCnOCdM',
    featured: true,
    order: 101
  },
  {
    id: 'youtube-etv-seethakka',
    title: 'స్వయంకృషి సంస్థను సందర్శించిన మంత్రి సీతక్క',
    outlet: 'ETV Telangana',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'YOUTUBE',
    image: '',
    video: 'https://www.youtube.com/watch?v=fqH8vlNlX9c',
    isClipping: false,
    excerpt: 'ETV Telangana coverage of Minister Seethakka’s visit to Swayamkrushi and her interaction with the organisation.',
    readTime: 'YouTube',
    tags: ['YouTube', 'ETV Telangana', 'Seethakka', 'Telugu'],
    articleUrl: 'https://youtu.be/fqH8vlNlX9c',
    featured: true,
    order: 102
  },
  {
    id: 'youtube-swatantra-tv-seethakka',
    title: 'Seethakka Appreciates Swayamkrushi Organization | Special Visit to Disabled Students',
    outlet: 'Swatantra TV',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'YOUTUBE',
    image: '',
    video: 'https://www.youtube.com/watch?v=q7eGQKm59jc',
    isClipping: false,
    excerpt: 'Swatantra TV covers Minister Seethakka’s special visit to Swayamkrushi and her appreciation of the organisation’s work with students with disabilities.',
    readTime: 'YouTube',
    tags: ['YouTube', 'Swatantra TV', 'Seethakka', 'Swayamkrushi'],
    articleUrl: 'https://youtu.be/q7eGQKm59jc',
    featured: true,
    order: 103
  },
  {
    id: 'youtube-100-tv-seethakka',
    title: "జవహర్‌నగర్ 'స్వయంకృషి' సేవా సంస్థను సందర్శించిన మంత్రి సీతక్క",
    outlet: '100 TV News',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'YOUTUBE',
    image: '',
    video: 'https://www.youtube.com/watch?v=0C-wA51-WJI',
    isClipping: false,
    excerpt: '100 TV News coverage of Minister Seethakka’s visit to Swayamkrushi in Jawaharnagar and her focus on the welfare of persons with disabilities.',
    readTime: 'YouTube',
    tags: ['YouTube', '100 TV', 'Seethakka', 'Telugu'],
    articleUrl: 'https://youtu.be/0C-wA51-WJI',
    featured: true,
    order: 104
  },
  {
    id: 'youtube-dd-news-seethakka',
    title: 'Minister Seethakka Attends 35th Anniversary Celebrations of Swayamkrushi in Jawaharnagar',
    outlet: 'DD NEWS Telangana',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'YOUTUBE',
    image: '',
    video: 'https://www.youtube.com/watch?v=T0vwBO5iPBc',
    isClipping: false,
    excerpt: 'DD NEWS Telangana coverage of Minister Seethakka attending Swayamkrushi’s 35th anniversary celebrations in Jawaharnagar.',
    readTime: 'YouTube',
    tags: ['YouTube', 'DD NEWS Telangana', 'Seethakka', 'Coral Jubilee'],
    articleUrl: 'https://youtu.be/T0vwBO5iPBc',
    featured: true,
    order: 99
  },
  {
    id: 'brk-news-reporter-ramu',
    title: 'BRK News: Swayamkrushi Coverage — Reporter Ramu',
    outlet: 'BRK NEWS Reporter Ramu',
    outletType: 'Digital & Magazines',
    date: '2026',
    category: 'Video Coverage',
    badge: 'VIDEO',
    image: '',
    video: '/media-buzz/brk-news-reporter-ramu.mp4',
    isClipping: false,
    excerpt: 'BRK News coverage of Swayamkrushi, reported by Ramu.',
    readTime: 'Video',
    tags: ['BRK News', 'Reporter Ramu', 'Video', 'Swayamkrushi'],
    articleUrl: '',
    featured: true,
    order: 105
  }
]

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)

  // Active Tab
  const [activeTab, setActiveTab] = useState('dashboard') // dashboard, analytics, committee, mediabuzz, articles, accolades, certificates, faqs, inquiries, newsletter, settings

  // Toast notifications
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  // Dashboard Stats & Analytics
  const [stats, setStats] = useState({
    articles: 0,
    committee: 0,
    mediaBuzz: 0,
    accolades: 0,
    certificates: 0,
    faqs: 0,
    inquiries: 0,
    unreadInquiries: 0,
    subscribers: 0,
    uniqueVisitors: 0,
    todayUniqueVisitors: 0,
    totalViews: 0,
    campaigns: 0
  })
  const [analytics, setAnalytics] = useState({
    totalUniqueVisitors: 0,
    totalPageViews: 0,
    todayUniqueVisitors: 0,
    todayPageViews: 0,
    sevenDaysData: [],
    topPages: [],
    devices: [],
    recentVisits: []
  })

  // Data states
  const [articles, setArticles] = useState([])
  const [committeeMembers, setCommitteeMembers] = useState([])
  const [mediaBuzzItems, setMediaBuzzItems] = useState([])
  const [committeeCategoryFilter, setCommitteeCategoryFilter] = useState('all')
  const [mediaTypeFilter, setMediaTypeFilter] = useState('all')
  const [accolades, setAccolades] = useState({ featured: null, timeline: [] })
  const [certificates, setCertificates] = useState([])
  const [eventImages, setEventImages] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [faqs, setFaqs] = useState([])
  const [inquiries, setInquiries] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [settings, setSettings] = useState({
    orgName: '',
    tagline: '',
    phone1: '',
    phone2: '',
    email: '',
    address: '',
    regNo: '',
    founderQuote: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    upiId: '',
    circleLeftImage: '',
    circleCenterImage: '',
    circleRightImage: '',
    joinUsBadgeImage: '',
    circleLeftPos: 'center 50%',
    circleCenterPos: 'center 50%',
    circleRightPos: 'center 52%',
  })

  // Committee Form & Modal state
  const [editingCommitteeMember, setEditingCommitteeMember] = useState(null)
  const [showCommitteeModal, setShowCommitteeModal] = useState(false)
  const [committeeForm, setCommitteeForm] = useState({
    id: '',
    name: '',
    role: 'Executive Member',
    roleCategory: 'Executive',
    designation: '',
    credentials: '',
    badge: 'EXECUTIVE MEMBER',
    colorTheme: 'burgundy',
    image: '',
    bio: '',
    tags: '',
    initials: '',
    order: 0
  })

  // Media Buzz Form & Modal state
  const [editingMediaBuzz, setEditingMediaBuzz] = useState(null)
  const [showMediaBuzzModal, setShowMediaBuzzModal] = useState(false)
  const [mediaBuzzForm, setMediaBuzzForm] = useState({
    id: '',
    title: '',
    outlet: '',
    outletType: 'Print & Newspapers',
    date: '',
    category: 'General Coverage',
    badge: 'MEDIA SPOTLIGHT',
    image: '',
    isClipping: false,
    excerpt: '',
    readTime: 'Read Report',
    tags: '',
    articleUrl: '',
    shareUrl: '',
    featured: false,
    order: 0
  })

  // Loading & Filter states
  const [loading, setLoading] = useState(false)
  const [articleSectionFilter, setArticleSectionFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [subscriberSearch, setSubscriberSearch] = useState('')

  // Newsletter selection & campaign composer state
  const [selectedSubscribers, setSelectedSubscribers] = useState([]) // array of email strings
  const [campaignForm, setCampaignForm] = useState({
    subject: '',
    category: 'Newsletter & Updates',
    contentHtml: ''
  })
  const [sendingCampaign, setSendingCampaign] = useState(false)

  // Modal / Form states
  const [editingArticle, setEditingArticle] = useState(null)
  const [articleForm, setArticleForm] = useState({
    id: '',
    title: '',
    excerpt: '',
    contentHtml: '',
    paragraphs: [''],
    category: 'Stories & Milestones',
    section: 'main',
    attribution: 'Swayamkrushi Archives',
    featuredMediaType: 'image',
    mediaType: 'image',
    imageUrl: '',
    videoUrl: '',
    videoThumbnailUrl: '',
    videoPosterUrl: '',
    imageAlt: '',
    hasThumbnail: true,
    featured: false,
    order: 0
  })

  const [editingAccolade, setEditingAccolade] = useState(null)
  const [accoladeForm, setAccoladeForm] = useState({
    id: '',
    year: '',
    title: '',
    presenter: '',
    presentedBy: '',
    badge: '',
    shortDesc: '',
    fullDesc: '',
    imageUrl: '',
    imageLabel: '',
    isFeatured: false,
    order: 0
  })

  const [certificateForm, setCertificateForm] = useState({
    title: '',
    caption: '',
    year: '',
    imageUrl: '',
    order: 0
  })

  const [eventImageForm, setEventImageForm] = useState({
    title: '',
    caption: '',
    media: [],
    order: 0
  })
  const [editingEvent, setEditingEvent] = useState(null)
  const [eventUploadProgress, setEventUploadProgress] = useState('')

  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    description: '',
    images: []
  })
  const [editingAnnouncement, setEditingAnnouncement] = useState(null)
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false)
  const [announcementUploadProgress, setAnnouncementUploadProgress] = useState('')
  const [justMovedEventId, setJustMovedEventId] = useState(null)

  const [editingFaq, setEditingFaq] = useState(null)
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    category: 'General',
    order: 0
  })

  const [uploadingImage, setUploadingImage] = useState(false)
  const [showArticleModal, setShowArticleModal] = useState(false)
  const [showAccoladeModal, setShowAccoladeModal] = useState(false)
  const [showCertModal, setShowCertModal] = useState(false)
  const [showEventModal, setShowEventModal] = useState(false)
  const [showFaqModal, setShowFaqModal] = useState(false)

  // Insiders Video Stories State
  const [insiders, setInsiders] = useState([])
  const [insiderCategoryFilter, setInsiderCategoryFilter] = useState('all')
  const [insiderSearch, setInsiderSearch] = useState('')
  const [showInsiderModal, setShowInsiderModal] = useState(false)
  const [editingInsider, setEditingInsider] = useState(null)
  const [insiderForm, setInsiderForm] = useState({
    id: '',
    name: '',
    role: '',
    category: 'Educators & Staff',
    tag: 'INSIDER STORY',
    orgBadge: 'SWAYAMKRUSHI',
    duration: '2:30',
    thumbnail: '',
    videoUrl: '',
    quote: '',
    description: '',
    order: 0,
    active: true
  })
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false)
  const [uploadingVideo, setUploadingVideo] = useState(false)
  const [uploadingStoryImage, setUploadingStoryImage] = useState(false)
  const [uploadingStoryVideo, setUploadingStoryVideo] = useState(false)
  const [previewingVideo, setPreviewingVideo] = useState(null)

  // Interactive Circle Cropper Modal State
  const [cropModal, setCropModal] = useState({
    isOpen: false,
    imageSrc: '',
    title: 'Crop Photo to Circle',
    subtitle: 'Drag image to pan, scroll or use slider to zoom into the exact circle area.',
    targetField: '',
    targetSetter: null
  })
  // Ref so async handlers always get the latest targetField / targetSetter without stale closure
  const cropModalRef = useRef({ targetField: '', targetSetter: null })
  const loadedArticleHtmlRef = useRef('')

  // ─── DIRECT SPEAK & DIRECTOR'S VOICE DEDICATED PAGE STATE ────────────────
  const [directSpeakSelectedId, setDirectSpeakSelectedId] = useState('story-encounter')
  const [directSpeakViewMode, setDirectSpeakViewMode] = useState('split') // 'split' | 'editor' | 'preview'
  const [savingDirectSpeak, setSavingDirectSpeak] = useState(false)
  const [directSpeakForm, setDirectSpeakForm] = useState({
    id: 'story-encounter',
    title: 'Chance Encounter That Changed My Life',
    category: "Director's Voice",
    attribution: 'Ms Manjulaa Kalyaan',
    excerpt: 'A chance encounter with Dr Maria Egg-Benes, a renowned special educator from Switzerland, at a workshop in Bengaluru, turned out to be the turning point in my life, and a defining moment which revealed the path I was to take to serve the less fortunate in society.',
    contentHtml: '',
    paragraphs: [],
    mediaType: 'image',
    imageUrl: '',
    videoUrl: '',
    imageAlt: 'Chance Encounter That Changed My Life',
    hasThumbnail: true,
    section: 'right',
    featured: false,
    order: 1
  })

  // Sync Direct Speak form whenever articles list changes or active Direct Speak item switches
  useEffect(() => {
    if (articles && articles.length > 0) {
      const match =
        articles.find((a) => (a.id || a._id) === directSpeakSelectedId) ||
        articles.find((a) => a.id === 'story-encounter') ||
        articles.find((a) => a.category?.toLowerCase().includes('director')) ||
        articles.find((a) => a.title?.toLowerCase().includes('chance encounter'))

      if (match) {
        setDirectSpeakForm({
          id: match.id || match._id || 'story-encounter',
          _id: match._id,
          title: match.title || '',
          category: match.category || "Director's Voice",
          attribution: match.attribution || 'Ms Manjulaa Kalyaan',
          excerpt: match.excerpt || '',
          contentHtml: match.contentHtml || (match.paragraphs ? match.paragraphs.map((p) => `<p>${p}</p>`).join('') : ''),
          paragraphs: match.paragraphs || [],
          mediaType: match.mediaType || (match.videoUrl ? 'video' : 'image'),
          imageUrl: match.imageUrl || '',
          videoUrl: match.videoUrl || '',
          imageAlt: match.imageAlt || match.title || '',
          hasThumbnail: match.hasThumbnail !== false,
          section: match.section || 'right',
          featured: match.featured || false,
          order: match.order || 1
        })
      }
    }
  }, [articles, directSpeakSelectedId])


  const showNotification = (message, type = 'success') => {
    setToast({ show: true, message, type })
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' })
    }, 4000)
  }

  // Check auth session
  useEffect(() => {
    const token = localStorage.getItem('swayamkrushi_admin_token')
    if (token) {
      setIsAuthenticated(true)
      loadInitialData()
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    try {
      const res = await adminLogin(passwordInput)
      if (res.success) {
        localStorage.setItem('swayamkrushi_admin_token', res.token)
        setIsAuthenticated(true)
        showNotification('Welcome to Swayamkrushi Admin & CMS Portal!')
        loadInitialData()
      }
    } catch (err) {
      setAuthError(err.message || 'Invalid passcode')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('swayamkrushi_admin_token')
    setIsAuthenticated(false)
    setPasswordInput('')
  }

  const loadInitialData = async () => {
    setLoading(true)
    try {
      const [
        statsData,
        analyticsData,
        settingsData,
        articlesData,
        accoladesData,
        faqsData,
        inqData,
        certsData,
        eventsData,
        announcementsData,
        subsData,
        campData,
        insidersData,
        committeeData,
        mediaData
      ] = await Promise.all([
        fetchAdminStats(),
        fetchAnalyticsSummary(),
        fetchSettings(),
        fetchArticles(),
        fetchAccolades(),
        fetchFaqs(),
        fetchInquiries(),
        fetchCertificates(),
        fetchEventImages(),
        fetchAnnouncements(),
        fetchSubscribers(),
        fetchCampaigns(),
        fetchInsiders(),
        fetchCommitteeMembers(),
        fetchMediaBuzz()
      ])

      if (statsData) setStats(statsData)
      if (analyticsData) setAnalytics(analyticsData)
      if (settingsData) setSettings(settingsData)
      if (articlesData) setArticles(articlesData)
      if (accoladesData) {
        setAccolades({
          featured: accoladesData.featured,
          timeline: accoladesData.timeline || []
        })
      }
      if (certsData && certsData.length) {
        setCertificates(certsData)
      } else if (accoladesData?.certificates) {
        setCertificates(accoladesData.certificates)
      }
      if (Array.isArray(eventsData)) {
        setEventImages(eventsData)
      }
      if (Array.isArray(announcementsData)) {
        setAnnouncements(announcementsData)
      }
      if (faqsData) setFaqs(faqsData)
      if (inqData) setInquiries(inqData)
      if (subsData) {
        setSubscribers(subsData)
        // Default select all active subscribers
        setSelectedSubscribers(subsData.filter((s) => s.status === 'active').map((s) => s.email))
      }
      if (campData) setCampaigns(campData)
      if (insidersData) setInsiders(insidersData)

      if (committeeData && committeeData.length > 0) {
        setCommitteeMembers(committeeData)
      } else {
        const local = localStorage.getItem('swayamkrushi_committee_members')
        if (local) {
          try { setCommitteeMembers(JSON.parse(local)) } catch (e) { setCommitteeMembers(DEFAULT_COMMITTEE_MEMBERS) }
        } else {
          setCommitteeMembers(DEFAULT_COMMITTEE_MEMBERS)
        }
      }

      if (mediaData && mediaData.length > 0) {
        const validData = mediaData.filter((a) => a.title && a.title.trim())
        const dataIds = new Set(validData.map((a) => a.id))
        const missingDefaults = DEFAULT_MEDIA_ARTICLES.filter((a) => !dataIds.has(a.id))
        const merged = [...validData, ...missingDefaults].sort((a, b) => (a.order || 0) - (b.order || 0))
        setMediaBuzzItems(merged)
      } else {
        const local = localStorage.getItem('swayamkrushi_media_buzz')
        if (local) {
          try { setMediaBuzzItems(JSON.parse(local)) } catch (e) { setMediaBuzzItems(DEFAULT_MEDIA_ARTICLES) }
        } else {
          setMediaBuzzItems(DEFAULT_MEDIA_ARTICLES)
        }
      }
    } catch (err) {
      console.error('Error loading data:', err)
      showNotification('Error loading initial data: ' + err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // ─── INSIDERS VIDEO STORIES ACTIONS ─────────────────────────────────────
  const openNewInsiderModal = () => {
    setEditingInsider(null)
    setInsiderForm({
      id: '',
      name: '',
      role: '',
      category: 'Educators & Staff',
      tag: 'INSIDER STORY',
      orgBadge: 'SWAYAMKRUSHI',
      duration: '2:30',
      thumbnail: '',
      videoUrl: '',
      quote: '',
      description: '',
      order: insiders.length + 1,
      active: true
    })
    setShowInsiderModal(true)
  }

  const openEditInsiderModal = (item) => {
    setEditingInsider(item)
    setInsiderForm({
      id: item.id || '',
      name: item.name || '',
      role: item.role || '',
      category: item.category || 'Educators & Staff',
      tag: item.tag || 'INSIDER STORY',
      orgBadge: item.orgBadge || 'SWAYAMKRUSHI',
      duration: item.duration || '2:30',
      thumbnail: item.thumbnail || '',
      videoUrl: item.videoUrl || '',
      quote: item.quote || '',
      description: item.description || '',
      order: item.order || 0,
      active: item.active !== false
    })
    setShowInsiderModal(true)
  }

  const handleSaveInsider = async (e) => {
    e.preventDefault()
    try {
      if (editingInsider) {
        await updateInsider(editingInsider.id, insiderForm)
        showNotification('Insider video updated successfully!')
      } else {
        await createInsider(insiderForm)
        showNotification('New insider video published!')
      }
      setShowInsiderModal(false)
      const refreshed = await fetchInsiders()
      if (refreshed) setInsiders(refreshed)
    } catch (err) {
      showNotification('Failed to save insider story: ' + err.message, 'error')
    }
  }

  const handleDeleteInsider = async (id, name) => {
    if (!window.confirm(`Delete insider video for "${name}"?`)) return
    try {
      await deleteInsider(id)
      showNotification('Insider video removed successfully')
      const refreshed = await fetchInsiders()
      if (refreshed) setInsiders(refreshed)
    } catch (err) {
      showNotification('Failed to delete insider story: ' + err.message, 'error')
    }
  }

  const handleToggleInsiderActive = async (item) => {
    try {
      const updated = !item.active
      await updateInsider(item.id, { active: updated })
      showNotification(`Video marked as ${updated ? 'Active' : 'Draft'}`)
      const refreshed = await fetchInsiders()
      if (refreshed) setInsiders(refreshed)
    } catch (err) {
      showNotification('Failed to toggle status: ' + err.message, 'error')
    }
  }

  const handleThumbnailUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingThumbnail(true)
    try {
      const url = await uploadImage(file)
      setInsiderForm((prev) => ({ ...prev, thumbnail: url }))
      showNotification('Thumbnail image uploaded to Cloudinary!')
    } catch (err) {
      showNotification('Thumbnail upload failed: ' + err.message, 'error')
    } finally {
      setUploadingThumbnail(false)
    }
  }

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Auto-detect duration from video file
    try {
      const videoElem = document.createElement('video')
      videoElem.preload = 'metadata'
      videoElem.src = URL.createObjectURL(file)
      videoElem.onloadedmetadata = () => {
        window.URL.revokeObjectURL(videoElem.src)
        const sec = Math.round(videoElem.duration)
        if (!isNaN(sec) && sec > 0) {
          const mins = Math.floor(sec / 60)
          const remSecs = sec % 60
          const formattedDuration = `${mins}:${remSecs.toString().padStart(2, '0')}`
          setInsiderForm((prev) => ({ ...prev, duration: formattedDuration }))
        }
      }
    } catch (err) {
      console.warn('Could not auto-detect video duration:', err)
    }

    setUploadingVideo(true)
    try {
      const url = await uploadMedia(file)
      setInsiderForm((prev) => ({ ...prev, videoUrl: url }))
      showNotification('Video file uploaded to Cloudinary!')
    } catch (err) {
      showNotification('Video upload failed: ' + err.message, 'error')
    } finally {
      setUploadingVideo(false)
    }
  }

  // ─── CLOUDINARY IMAGE UPLOAD HELPER ──────────────────────────────────────
  const handleFileUpload = async (e, targetSetter, fieldName = 'imageUrl') => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const uploadedUrl = await uploadImage(file)
      targetSetter((prev) => ({
        ...prev,
        [fieldName]: uploadedUrl
      }))
      showNotification('Image uploaded to Cloudinary successfully!')
    } catch (err) {
      showNotification('Image upload failed: ' + err.message, 'error')
    } finally {
      setUploadingImage(false)
    }
  }

  const handleArticleVideoUpload = async (e, targetSetter, fieldName = 'videoUrl') => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingVideo(true)
    try {
      const uploadedUrl = await uploadMedia(file)
      const autoThumb = getVideoThumbnailUrl(uploadedUrl) || ''
      targetSetter((prev) => ({
        ...prev,
        [fieldName]: uploadedUrl,
        videoThumbnailUrl: autoThumb,
        featuredMediaType: 'video',
        mediaType: 'video',
        hasThumbnail: true
      }))
      showNotification('Video uploaded & Cloudinary thumbnail generated successfully!')
    } catch (err) {
      showNotification('Video upload failed: ' + err.message, 'error')
    } finally {
      setUploadingVideo(false)
    }
  }

  // ─── INTERACTIVE CIRCULAR IMAGE CROP HANDLERS ────────────────────────────
  const handleOpenCropModal = (imageSrc, targetField, targetSetter, title, subtitle) => {
    if (!imageSrc) return
    // Keep ref in sync so async save handler always reads latest values
    cropModalRef.current = { targetField, targetSetter }
    setCropModal({
      isOpen: true,
      imageSrc,
      title: title || 'Crop Photo to Circle',
      subtitle: subtitle || 'Drag to reposition, use slider to zoom into the circular area.',
      targetField,
      targetSetter
    })
  }

  const handleFileSelectForCrop = (e, targetSetter, fieldName, title, subtitle) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      // Keep ref in sync
      cropModalRef.current = { targetField: fieldName, targetSetter }
      setCropModal({
        isOpen: true,
        imageSrc: reader.result,
        title: title || 'Crop New Photo to Circle',
        subtitle: subtitle || 'Drag to position and zoom inside the circular preview before saving.',
        targetField: fieldName,
        targetSetter
      })
    }
    reader.readAsDataURL(file)
    e.target.value = '' // Reset so user can pick same file again if desired
  }

  // Helper: strip MongoDB internal fields before sending to API
  const cleanSettingsPayload = (s) => {
    const { _id, __v, createdAt, updatedAt, key, ...clean } = s
    return clean
  }

  const handleSaveCroppedResult = async (croppedResult) => {
    const { file, blob, previewUrl } = croppedResult
    // Use ref — never the stale closure value from cropModal state
    const { targetField: fieldName, targetSetter } = cropModalRef.current

    if (!targetSetter || !fieldName) {
      console.warn('handleSaveCroppedResult: missing targetField or targetSetter')
      return
    }

    setUploadingImage(true)
    try {
      // Upload cropped PNG to Cloudinary via backend
      const uploadedUrl = await uploadImage(file || new File([blob], 'cropped.png', { type: 'image/png' }))

      // Update React state AND immediately persist the new URL to DB
      targetSetter((prevSettings) => {
        const nextSettings = { ...prevSettings, [fieldName]: uploadedUrl }
        // Persist to database right away so it survives page refresh
        updateSettings(cleanSettingsPayload(nextSettings))
          .then(() => console.log('Auto-saved circle image to DB'))
          .catch((e) => console.warn('Auto-save DB error:', e))
        return nextSettings
      })

      showNotification('✓ Circular crop saved & synced to main website!')
    } catch (uploadErr) {
      console.warn('Cloudinary upload failed, storing data URL:', uploadErr)
      // Fallback: store base64 data URL directly
      targetSetter((prevSettings) => {
        const nextSettings = { ...prevSettings, [fieldName]: previewUrl }
        updateSettings(cleanSettingsPayload(nextSettings))
          .then(() => console.log('Auto-saved circle image (data URL) to DB'))
          .catch((e) => console.warn('Auto-save DB error:', e))
        return nextSettings
      })
      showNotification('✓ Circular crop applied & synced to website!')
    } finally {
      setUploadingImage(false)
    }
  }

  // ─── ARTICLES ACTIONS ───────────────────────────────────────────────────
  const openNewArticleModal = () => {
    setEditingArticle(null)
    loadedArticleHtmlRef.current = ''
    setArticleForm({
      id: '',
      title: '',
      excerpt: '',
      contentHtml: '',
      paragraphs: [''],
      category: 'Stories & Milestones',
      section: 'main',
      attribution: 'Swayamkrushi Archives',
      featuredMediaType: 'image',
      mediaType: 'image',
      imageUrl: '',
      videoUrl: '',
      videoThumbnailUrl: '',
      videoPosterUrl: '',
      imageAlt: '',
      images: [],
      hasThumbnail: true,
      featured: false,
      order: articles.length + 1
    })
    setShowArticleModal(true)
  }

  const openEditArticleModal = (art) => {
    setEditingArticle(art)
    let initialHtml = art.contentHtml || ''
    if (!initialHtml && art.paragraphs && art.paragraphs.length) {
      initialHtml = art.paragraphs.map((p) => `<p>${p}</p>`).join('')
    }

    const hasThumb = art.hasThumbnail !== undefined
      ? !!art.hasThumbnail
      : (art.showThumbnail !== undefined ? !!art.showThumbnail : true)

    const rawVideo = art.videoUrl || ''
    const generatedThumb = getVideoThumbnailUrl(rawVideo)
    const mediaTypeDetermined = art.featuredMediaType || art.mediaType || (rawVideo ? 'video' : 'image')

    // Extract or normalize all story media (photos & videos) with captions
    let initialImages = []
    const hasExistingImagesArray = Array.isArray(art.images)
    if (hasExistingImagesArray && art.images.length > 0) {
      initialImages = art.images.map((img) => {
        const url = typeof img === 'string' ? img.trim() : (img.url || '').trim()
        const isVid = typeof img === 'object' && img.type ? img.type === 'video' : isVideoUrl(url)
        // If caption property was defined on the object (including explicit empty string ""), respect it!
        // Do NOT overwrite empty string with fallback.
        const caption = typeof img === 'object' && img.caption !== undefined
          ? img.caption
          : (typeof img === 'object' && img.alt !== undefined ? img.alt : (getKnownCaption(url) || ''))
        return {
          url,
          caption: caption || '',
          alt: caption || '',
          type: isVid ? 'video' : 'image',
          placement: typeof img === 'object' ? img.placement : undefined,
          size: typeof img === 'object' ? img.size : undefined,
          afterHeading: typeof img === 'object' ? (img.afterHeading || '') : ''
        }
      }).filter((item) => item.url.length > 0)
    }

    // Inspect contentHtml to find any embedded media that was NOT already in art.images
    let placedBodyVideo = false
    if (initialHtml) {
      const parser = new DOMParser()
      const doc = parser.parseFromString(initialHtml, 'text/html')
      
      // 1. Figures containing <img> or <video>
      const figures = Array.from(doc.querySelectorAll('figure'))
      figures.forEach((fig) => {
        const mediaEl = fig.querySelector('img, video')
        if (!mediaEl) return
        const isVid = mediaEl.tagName.toLowerCase() === 'video' || isVideoUrl(mediaEl.getAttribute('src'))
        const src = (mediaEl.getAttribute('src') || mediaEl.querySelector('source')?.getAttribute('src') || '').trim()
        const figcap = fig.querySelector('figcaption')
        const figurePlacement = fig.classList.contains('float-right')
          ? 'right'
          : fig.classList.contains('float-center')
            ? 'center'
            : fig.classList.contains('float-left')
              ? 'left'
              : undefined
        const figureSize = fig.classList.contains('size-big')
          ? 'big'
          : fig.classList.contains('size-small')
            ? 'small'
            : undefined
        if (isVid && (figureSize === 'big' || figurePlacement === 'center')) placedBodyVideo = true
        if (src) {
          const existing = initialImages.find((x) => isSameImage(x.url, src))
          if (existing) {
            if (!existing.placement && figurePlacement) existing.placement = figurePlacement
            if (!existing.size && figureSize) existing.size = figureSize
          } else {
            // Prefer caption written in HTML; do not force KNOWN_MEDIA_CAPTIONS over admin edits
            const captionText =
              figcap?.textContent?.trim() ||
              mediaEl.getAttribute('data-caption')?.trim() ||
              mediaEl.getAttribute('alt')?.trim() ||
              mediaEl.getAttribute('title')?.trim() ||
              ''
            initialImages.push({
              url: src,
              caption: captionText,
              alt: captionText,
              type: isVid ? 'video' : 'image',
              placement: figurePlacement,
              size: figureSize
            })
          }
        }
      })

      // 2. Standalone <video> tags not inside <figure>
      const standaloneVideos = Array.from(doc.querySelectorAll('video'))
      standaloneVideos.forEach((vidEl) => {
        if (vidEl.closest('figure')) return
        const src = (vidEl.getAttribute('src') || vidEl.querySelector('source')?.getAttribute('src') || '').trim()
        if (src) {
          const existing = initialImages.find((x) => isSameImage(x.url, src))
          if (!existing) {
            const captionText =
              vidEl.getAttribute('data-caption')?.trim() ||
              vidEl.getAttribute('title')?.trim() ||
              ''
            initialImages.push({
              url: src,
              caption: captionText,
              alt: captionText,
              type: 'video'
            })
          }
        }
      })

      // 3. Standalone <img> tags not inside <figure>
      const standaloneImgs = Array.from(doc.querySelectorAll('img'))
      standaloneImgs.forEach((imgEl) => {
        if (imgEl.closest('figure')) return
        const src = imgEl.getAttribute('src')?.trim()
        if (src) {
          const existing = initialImages.find((x) => isSameImage(x.url, src))
          if (!existing) {
            const altText = imgEl.getAttribute('alt')?.trim() || imgEl.getAttribute('title')?.trim() || ''
            initialImages.push({
              url: src,
              caption: altText,
              alt: altText,
              type: 'image'
            })
          }
        }
      })
    }

    // Fallback to defaults only if art.images was NEVER defined and initialImages is empty
    if (!hasExistingImagesArray && initialImages.length === 0) {
      const defaultImgs = DEFAULT_ARTICLE_IMAGES[art.id] || DEFAULT_ARTICLE_IMAGES[art._id]
      if (Array.isArray(defaultImgs) && defaultImgs.length > 0) {
        initialImages = defaultImgs.map((img) => ({
          ...img,
          type: img.type || (isVideoUrl(img.url) ? 'video' : 'image'),
          caption: img.caption || getKnownCaption(img.url) || ''
        }))
      }
    }

    const activeCover = art.imageUrl || DEFAULT_ARTICLE_COVER_IMAGES[art.id] || DEFAULT_ARTICLE_COVER_IMAGES[art._id] || ''

    // Determine correct caption for top cover / video:
    // If art.imageAlt is explicitly defined in DB (including empty string ""), respect it!
    // Only if art.imageAlt is undefined, fall back to default caption.
    let activeCaption = ''
    if (art.imageAlt !== undefined) {
      activeCaption = art.imageAlt
    } else {
      activeCaption = DEFAULT_ARTICLE_CAPTIONS[art.id] || DEFAULT_ARTICLE_CAPTIONS[art._id] || ''
    }

    loadedArticleHtmlRef.current = initialHtml
    const editorMediaType = placedBodyVideo ? 'image' : mediaTypeDetermined
    const videoStem = (rawVideo.split('/').pop() || '').replace(/\.(mp4|webm|mov|m4v).*$/i, '')
    const coverIsVideoPoster = Boolean(placedBodyVideo && videoStem && activeCover.includes(videoStem))
    setArticleForm({
      id: art.id,
      title: art.title || '',
      excerpt: art.excerpt || '',
      contentHtml: initialHtml,
      paragraphs: art.paragraphs && art.paragraphs.length ? art.paragraphs : [''],
      category: art.category || 'Stories & Milestones',
      section: art.section || 'main',
      attribution: art.attribution || 'Swayamkrushi Archives',
      featuredMediaType: editorMediaType,
      mediaType: editorMediaType,
      imageUrl: coverIsVideoPoster ? '' : activeCover,
      videoUrl: rawVideo,
      videoThumbnailUrl: art.videoThumbnailUrl || generatedThumb || '',
      videoPosterUrl: art.videoPosterUrl || '',
      imageAlt: activeCaption,
      images: initialImages,
      hasThumbnail: hasThumb,
      featured: !!art.featured,
      order: art.order || 0
    })
    setShowArticleModal(true)
  }

  const handleUpdateStoryMediaCaption = (index, newCaption) => {
    setArticleForm((prev) => {
      const nextImages = [...(prev.images || [])]
      if (nextImages[index]) {
        nextImages[index] = { ...nextImages[index], caption: newCaption }
      }
      return { ...prev, images: nextImages }
    })
  }
  const handleUpdateStoryImageCaption = handleUpdateStoryMediaCaption

  const handleRemoveStoryMedia = (index) => {
    const removedItem = (articleForm.images || [])[index]
    const removedUrl = typeof removedItem === 'string' ? removedItem : removedItem?.url

    setArticleForm((prev) => {
      const updatedImages = (prev.images || []).filter((_, i) => i !== index)
      let nextHtml = prev.contentHtml || ''
      if (nextHtml && removedUrl) {
        try {
          const parser = new DOMParser()
          const doc = parser.parseFromString(nextHtml, 'text/html')
          let changed = false

          // Remove any <figure> containing this media
          const figures = Array.from(doc.querySelectorAll('figure'))
          figures.forEach((fig) => {
            const mediaEl = fig.querySelector('img, video')
            const src = (mediaEl?.getAttribute('src') || mediaEl?.querySelector('source')?.getAttribute('src') || '').trim()
            if (src && (src === removedUrl || isSameImage(src, removedUrl))) {
              fig.remove()
              changed = true
            }
          })

          // Remove standalone <img> or <video>
          const standalones = Array.from(doc.querySelectorAll('img, video'))
          standalones.forEach((el) => {
            if (el.closest('figure')) return
            const src = (el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || '').trim()
            if (src && (src === removedUrl || isSameImage(src, removedUrl))) {
              const parent = el.parentElement
              el.remove()
              changed = true
              if (parent && (parent.tagName === 'P' || parent.tagName === 'DIV')) {
                if (!parent.textContent?.trim() && parent.children.length === 0) {
                  parent.remove()
                }
              }
            }
          })

          if (changed) {
            nextHtml = doc.body.innerHTML
          }
        } catch (err) {
          console.error('Error stripping removed media from contentHtml:', err)
        }
      }

      return {
        ...prev,
        images: updatedImages,
        contentHtml: nextHtml
      }
    })

    if (removedUrl && removedUrl.includes('cloudinary.com')) {
      const resType = (removedItem?.type === 'video' || isVideoUrl(removedUrl)) ? 'video' : 'image'
      deleteMediaFromCloudinary(removedUrl, resType).catch((err) =>
        console.error('Failed to delete removed media from Cloudinary:', err)
      )
    }

    showNotification('Media item permanently removed from article and Cloudinary.')
  }
  const handleRemoveStoryImage = handleRemoveStoryMedia

  const handleUploadStoryImage = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingStoryImage(true)
    try {
      const url = await uploadImage(file)
      setArticleForm((prev) => ({
        ...prev,
        images: [
          ...(prev.images || []),
          { url, caption: getKnownCaption(url), alt: '', type: 'image' }
        ]
      }))
      showNotification('Story photo added! You can now write its caption in the box below it.')
    } catch (err) {
      showNotification('Failed to upload image: ' + err.message, 'error')
    } finally {
      setUploadingStoryImage(false)
      e.target.value = ''
    }
  }

  const handleUploadStoryVideo = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingStoryVideo(true)
    try {
      const url = await uploadMedia(file, 'video')
      setArticleForm((prev) => ({
        ...prev,
        images: [
          ...(prev.images || []),
          { url, caption: getKnownCaption(url), alt: '', type: 'video' }
        ]
      }))
      showNotification('Story video added! You can now write its caption in the box below it.')
    } catch (err) {
      showNotification('Failed to upload video: ' + err.message, 'error')
    } finally {
      setUploadingStoryVideo(false)
      e.target.value = ''
    }
  }

  const handleAddStoryImageUrl = () => {
    const url = window.prompt('Enter Image URL (e.g. Cloudinary or web link):')
    if (url && url.trim()) {
      const cleanUrl = url.trim()
      setArticleForm((prev) => ({
        ...prev,
        images: [
          ...(prev.images || []),
          { url: cleanUrl, caption: getKnownCaption(cleanUrl), alt: '', type: 'image' }
        ]
      }))
    }
  }

  const handleAddStoryVideoUrl = () => {
    const url = window.prompt('Enter Video URL (e.g. Cloudinary .mp4 or direct video link):')
    if (url && url.trim()) {
      const cleanUrl = url.trim()
      setArticleForm((prev) => ({
        ...prev,
        images: [
          ...(prev.images || []),
          { url: cleanUrl, caption: getKnownCaption(cleanUrl), alt: '', type: 'video' }
        ]
      }))
    }
  }

  const handleEditStoryMediaUrl = (index) => {
    const current = articleForm.images?.[index]?.url || ''
    const next = window.prompt('Update Media URL:', current)
    if (next !== null && next.trim()) {
      const cleanNext = next.trim()
      setArticleForm((prev) => {
        const nextImages = [...(prev.images || [])]
        if (nextImages[index]) {
          const isVid = isVideoUrl(cleanNext)
          nextImages[index] = {
            ...nextImages[index],
            url: cleanNext,
            type: isVid ? 'video' : 'image',
            caption: nextImages[index].caption || getKnownCaption(cleanNext) || ''
          }
        }
        return { ...prev, images: nextImages }
      })
    }
  }
  const handleEditStoryImageUrl = handleEditStoryMediaUrl

  const handleSaveArticle = async (e) => {
    e.preventDefault()
    try {
      let finalParagraphs = []
      if (articleForm.contentHtml) {
        const div = document.createElement('div')
        div.innerHTML = articleForm.contentHtml
        const ps = Array.from(div.querySelectorAll('p, blockquote, h1, h2, h3, li'))
        if (ps.length > 0) {
          finalParagraphs = ps.map((el) => el.textContent.trim()).filter((t) => t.length > 0)
        }
      }

      if (finalParagraphs.length === 0 && articleForm.paragraphs) {
        finalParagraphs = articleForm.paragraphs.filter((p) => p.trim().length > 0)
      }

      const isTextType = articleForm.hasThumbnail === false || articleForm.featuredMediaType === 'text' || articleForm.mediaType === 'text'
      const hasExplicitVideoUrl = Boolean(articleForm.videoUrl && articleForm.videoUrl.trim().length > 5)
      // A video that already sits full-width inside the story is not the page hero.
      // Caption saves were promoting that clip and floating the photos beside the text.
      const htmlForPlacement = loadedArticleHtmlRef.current || articleForm.contentHtml || ''
      const placedBodyVideo = /<figure[^>]*(?:size-big|float-center)[^>]*>[\s\S]*?<video\b/i.test(htmlForPlacement)
      const featuredIsVideo = articleForm.featuredMediaType === 'video' && !placedBodyVideo
      const isVideoType = !isTextType && featuredIsVideo && hasExplicitVideoUrl

      const finalMediaType = isTextType ? 'text' : (isVideoType ? 'video' : 'image')
      const finalHasThumb = !isTextType

      const rawVideo = isVideoType ? articleForm.videoUrl.trim() : ''
      const generatedThumb = getVideoThumbnailUrl(rawVideo)
      const customPoster = isVideoType && articleForm.videoPosterUrl && articleForm.videoPosterUrl.trim().length > 5 ? articleForm.videoPosterUrl.trim() : ''
      const finalThumbnailUrl = isVideoType ? (articleForm.videoThumbnailUrl?.trim() || generatedThumb || '') : ''

      // The editor rewrites placed figures. Keep the stored layout and apply only the wording change.
      const loadedHtml = loadedArticleHtmlRef.current || ''
      let finalContentHtml = mergeEditorTextIntoLayout(loadedHtml, articleForm.contentHtml || '')
      const cleanedImages = []
      const pushUniqueMedia = (entry) => {
        if (!entry?.url) return
        const existing = cleanedImages.find((m) => isSameImage(m.url, entry.url))
        if (existing) {
          // Prefer captions from the admin story-media boxes (including cleared "")
          if (entry.caption !== undefined && entry.caption !== null) {
            existing.caption = String(entry.caption).trim()
            existing.alt = existing.caption
          }
          if (entry.type) existing.type = entry.type
          if (!existing.placement && entry.placement) existing.placement = entry.placement
          if (!existing.size && entry.size) existing.size = entry.size
          if (!existing.afterHeading && entry.afterHeading) existing.afterHeading = entry.afterHeading
          return
        }
        cleanedImages.push({
          url: entry.url,
          caption: entry.caption != null ? String(entry.caption).trim() : '',
          alt: entry.caption != null ? String(entry.caption).trim() : '',
          type: entry.type || (isVideoUrl(entry.url) ? 'video' : 'image'),
          ...(entry.placement ? { placement: entry.placement } : {}),
          ...(entry.size ? { size: entry.size } : {}),
          ...(entry.afterHeading ? { afterHeading: entry.afterHeading } : {})
        })
      }

      ;(articleForm.images || []).forEach((img) => {
        const url = typeof img === 'string' ? img.trim() : (img.url || '').trim()
        if (!url) return
        const isVid = typeof img === 'object' && img.type ? img.type === 'video' : isVideoUrl(url)
        const cap =
          typeof img === 'object' && img.caption !== undefined && img.caption !== null
            ? String(img.caption)
            : ''
        pushUniqueMedia({
          url,
          caption: cap,
          type: isVid ? 'video' : 'image',
          placement: typeof img === 'object' ? img.placement : undefined,
          size: typeof img === 'object' ? img.size : undefined,
          afterHeading: typeof img === 'object' ? img.afterHeading : undefined
        })
      })

      // Always run DOM sync when there is body HTML and/or story media to persist
      if (finalContentHtml || cleanedImages.length > 0) {
        const parser = new DOMParser()
        const doc = parser.parseFromString(finalContentHtml || '<p></p>', 'text/html')
        let changed = Boolean(!finalContentHtml && cleanedImages.length > 0)

        // 1. Collect HTML-only media. Never overwrite captions already set in the admin boxes.
        // Do not fall back to KNOWN_MEDIA_CAPTIONS here — that was reverting video caption edits.
        const inHtmlMedia = Array.from(doc.querySelectorAll('img, video'))
        inHtmlMedia.forEach((el) => {
          const src = (el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || '').trim()
          if (!src) return
          const fig = el.closest('figure')
          const figurePlacement = fig?.classList.contains('float-right')
            ? 'right'
            : fig?.classList.contains('float-center')
              ? 'center'
              : fig?.classList.contains('float-left')
                ? 'left'
                : undefined
          const figureSize = fig?.classList.contains('size-big')
            ? 'big'
            : fig?.classList.contains('size-small')
              ? 'small'
              : undefined
          const existing = cleanedImages.find((m) => isSameImage(m.url, src))
          if (existing) {
            if (!existing.placement && figurePlacement) existing.placement = figurePlacement
            if (!existing.size && figureSize) existing.size = figureSize
            return
          }
          const isVid = el.tagName.toLowerCase() === 'video' || isVideoUrl(src)
          const figcap = fig?.querySelector('figcaption')?.textContent?.trim() || ''
          const cap =
            el.getAttribute('data-caption')?.trim() ||
            figcap ||
            el.getAttribute('alt')?.trim() ||
            el.getAttribute('title')?.trim() ||
            ''
          pushUniqueMedia({
            url: src,
            caption: cap,
            type: isVid ? 'video' : 'image',
            placement: figurePlacement,
            size: figureSize
          })
        })

        // 2a. If a featured hero video is set, strip matching embeds from body HTML so the
        // article page does not fetch/render the same video twice (hero + body).
        if (rawVideo) {
          Array.from(doc.querySelectorAll('video')).forEach((vidEl) => {
            const src = (vidEl.getAttribute('src') || vidEl.querySelector('source')?.getAttribute('src') || '').trim()
            if (!src || !isSameImage(src, rawVideo)) return
            const fig = vidEl.closest('figure')
            if (fig) fig.remove()
            else vidEl.remove()
            changed = true
          })
        }

        // 2. Append any story media from cleanedImages that are not yet in contentHtml
        cleanedImages.forEach((mObj) => {
          if (!mObj.url) return
          // Featured hero video is rendered by ArticlePage — do not also inject it into body HTML
          if (rawVideo && isSameImage(mObj.url, rawVideo)) return
          const alreadyInHtml = Array.from(doc.querySelectorAll('img, video')).some((el) => {
            const s = (el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || '').trim()
            return isSameImage(s, mObj.url)
          })
          if (!alreadyInHtml) {
            const fig = doc.createElement('figure')
            const isVid = mObj.type === 'video' || isVideoUrl(mObj.url)
            fig.className = `article-inline-figure float-left size-small ${isVid ? 'article-inline-video-figure' : ''}`
            if (isVid) {
              const vid = doc.createElement('video')
              vid.setAttribute('src', mObj.url)
              vid.setAttribute('controls', 'true')
              vid.setAttribute('playsinline', 'true')
              vid.style.maxWidth = '100%'
              vid.style.borderRadius = '8px'
              vid.style.margin = '20px auto'
              vid.style.display = 'block'
              if (mObj.caption) {
                vid.setAttribute('data-caption', mObj.caption)
                vid.setAttribute('title', mObj.caption)
              }
              fig.appendChild(vid)
            } else {
              const img = doc.createElement('img')
              img.setAttribute('src', mObj.url)
              if (mObj.caption) {
                img.setAttribute('alt', mObj.caption)
              }
              fig.appendChild(img)
            }
            if (mObj.caption) {
              const figcap = doc.createElement('figcaption')
              figcap.className = 'article-inline-caption'
              figcap.textContent = mObj.caption
              fig.appendChild(figcap)
            }
            doc.body.appendChild(fig)
            changed = true
          }
        })

        // 3. Sync captions for all figures and standalone media
        cleanedImages.forEach((mediaObj) => {
          if (!mediaObj.url) return
          const targetCaption = (mediaObj.caption || '').trim()

          const allFigures = Array.from(doc.querySelectorAll('figure'))
          allFigures.forEach((fig) => {
            const mediaEl = fig.querySelector('img, video')
            const src = (mediaEl?.getAttribute('src') || mediaEl?.querySelector('source')?.getAttribute('src') || '').trim()
            if (src && (src === mediaObj.url || isSameImage(src, mediaObj.url))) {
              let figcap = fig.querySelector('figcaption')
              const htmlCaption = (figcap?.textContent || '').trim()
              if (!targetCaption && htmlCaption) {
                mediaObj.caption = htmlCaption
                mediaObj.alt = htmlCaption
                return
              }
              if (targetCaption) {
                if (!figcap) {
                  figcap = doc.createElement('figcaption')
                  figcap.className = 'article-inline-caption'
                  fig.appendChild(figcap)
                }
                figcap.textContent = targetCaption
              } else if (figcap) {
                figcap.remove()
              }
              if (targetCaption) {
                mediaEl.setAttribute('alt', targetCaption)
              } else {
                mediaEl.removeAttribute('alt')
              }
              if (mediaEl.tagName.toLowerCase() === 'video') {
                if (targetCaption) {
                  mediaEl.setAttribute('data-caption', targetCaption)
                  mediaEl.setAttribute('title', targetCaption)
                } else {
                  mediaEl.removeAttribute('data-caption')
                  mediaEl.removeAttribute('title')
                }
              }
              changed = true
            }
          })

          const standaloneImgs = Array.from(doc.querySelectorAll('img'))
          standaloneImgs.forEach((imgEl) => {
            if (imgEl.closest('figure')) return
            const src = imgEl.getAttribute('src')?.trim()
            if (src && (src === mediaObj.url || isSameImage(src, mediaObj.url))) {
              if (targetCaption) {
                imgEl.setAttribute('alt', targetCaption)
                imgEl.setAttribute('title', targetCaption)
              } else {
                imgEl.removeAttribute('alt')
                imgEl.removeAttribute('title')
              }
              changed = true
            }
          })

          const standaloneVideos = Array.from(doc.querySelectorAll('video'))
          standaloneVideos.forEach((vidEl) => {
            if (vidEl.closest('figure')) return
            const src = (vidEl.getAttribute('src') || vidEl.querySelector('source')?.getAttribute('src') || '').trim()
            if (src && (src === mediaObj.url || isSameImage(src, mediaObj.url))) {
              if (targetCaption) {
                vidEl.setAttribute('data-caption', targetCaption)
                vidEl.setAttribute('title', targetCaption)
              } else {
                vidEl.removeAttribute('data-caption')
                vidEl.removeAttribute('title')
              }
              changed = true
            }
          })
        })

        if (changed) {
          finalContentHtml = doc.body.innerHTML
        }
      }

      let rawCoverUrl = finalMediaType === 'image'
        ? (articleForm.imageUrl?.trim() || '')
        : (customPoster || finalThumbnailUrl || articleForm.imageUrl || '')
      if (!isVideoType && placedBodyVideo && articleForm.videoUrl) {
        const videoStem = articleForm.videoUrl.split('/').pop().replace(/\.(mp4|webm|mov|m4v).*$/i, '')
        if (videoStem && rawCoverUrl.includes(videoStem)) rawCoverUrl = ''
      }

      if (finalContentHtml) {
        const paraDoc = document.createElement('div')
        paraDoc.innerHTML = finalContentHtml.replace(/<figcaption[\s\S]*?<\/figcaption>/gi, '')
        paraDoc.querySelectorAll('figure, img, video, iframe, hr').forEach((el) => el.remove())
        const extracted = Array.from(paraDoc.querySelectorAll('p, blockquote, h1, h2, h3, li'))
          .map((el) => el.textContent.trim())
          .filter((text) => text.length > 0)
        if (extracted.length > 0) finalParagraphs = extracted
      }

      const cleanedPayload = {
        ...articleForm,
        contentHtml: finalContentHtml,
        images: cleanedImages,
        imageAlt: articleForm.imageAlt !== undefined ? articleForm.imageAlt.trim() : '',
        featuredMediaType: finalMediaType,
        mediaType: finalMediaType,
        videoUrl: isVideoType
          ? rawVideo
          : (placedBodyVideo && articleForm.videoUrl ? articleForm.videoUrl.trim() : ''),
        videoThumbnailUrl: finalThumbnailUrl,
        videoPosterUrl: customPoster,
        hasThumbnail: finalHasThumb,
        showThumbnail: finalHasThumb,
        imageUrl: sanitizeImageUrl(rawCoverUrl),
        paragraphs: finalParagraphs.length > 0 ? finalParagraphs : [articleForm.excerpt]
      }

      if (editingArticle) {
        await updateArticle(editingArticle.id || editingArticle._id, cleanedPayload)
        showNotification('Article updated successfully!')
      } else {
        await createArticle(cleanedPayload)
        showNotification('New article published successfully!')
      }
      setShowArticleModal(false)
      const refreshed = await fetchArticles()
      if (refreshed) setArticles(refreshed)
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to save article: ' + err.message, 'error')
    }
  }

  const handleDeleteArticle = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete article "${title}"?`)) return
    try {
      await deleteArticle(id)
      showNotification('Article deleted successfully')
      setArticles((prev) => prev.filter((a) => a.id !== id && a._id !== id))
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to delete article: ' + err.message, 'error')
    }
  }

  // ─── DIRECT SPEAK DEDICATED ACTIONS ──────────────────────────────────────
  const handleSaveDirectSpeak = async (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setSavingDirectSpeak(true)
    try {
      let finalParagraphs = []
      if (directSpeakForm.contentHtml) {
        const div = document.createElement('div')
        div.innerHTML = directSpeakForm.contentHtml
        const ps = Array.from(div.querySelectorAll('p, blockquote, h1, h2, h3, li'))
        if (ps.length > 0) {
          finalParagraphs = ps.map((el) => el.textContent.trim()).filter((t) => t.length > 0)
        }
      }

      if (finalParagraphs.length === 0 && directSpeakForm.paragraphs) {
        finalParagraphs = directSpeakForm.paragraphs.filter((p) => p.trim().length > 0)
      }

      const isThumb = directSpeakForm.hasThumbnail !== false && directSpeakForm.hasThumbnail !== 'false'
      const isVideoType = directSpeakForm.mediaType === 'video' && Boolean(directSpeakForm.videoUrl && directSpeakForm.videoUrl.trim().length > 5)

      const cleanedPayload = {
        ...directSpeakForm,
        mediaType: isVideoType ? 'video' : 'image',
        videoUrl: isVideoType ? directSpeakForm.videoUrl.trim() : '',
        hasThumbnail: isThumb,
        showThumbnail: isThumb,
        imageUrl: isThumb ? (directSpeakForm.imageUrl || '') : '',
        paragraphs: finalParagraphs.length > 0 ? finalParagraphs : [directSpeakForm.excerpt]
      }

      const targetId = directSpeakForm.id || directSpeakForm._id || 'story-encounter'
      const existing = articles.find((a) => a.id === targetId || a._id === targetId)

      if (existing) {
        await updateArticle(existing.id || existing._id, cleanedPayload)
      } else {
        await createArticle(cleanedPayload)
      }

      showNotification("✨ Director's Voice / Direct Speak page updated & published successfully!")
      const refreshed = await fetchArticles()
      if (refreshed) setArticles(refreshed)
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification("Failed to save Director's Voice: " + err.message, 'error')
    } finally {
      setSavingDirectSpeak(false)
    }
  }

  const handleSelectDirectSpeakArticle = (art) => {
    setDirectSpeakSelectedId(art.id || art._id)
    let initialHtml = art.contentHtml || ''
    if (!initialHtml && art.paragraphs && art.paragraphs.length) {
      initialHtml = art.paragraphs.map((p) => `<p>${p}</p>`).join('')
    }
    const hasThumb = art.hasThumbnail !== undefined
      ? !!art.hasThumbnail
      : (art.showThumbnail !== undefined ? !!art.showThumbnail : true)

    setDirectSpeakForm({
      id: art.id || art._id,
      _id: art._id,
      title: art.title || '',
      category: art.category || "Director's Voice",
      attribution: art.attribution || 'Ms Manjulaa Kalyaan',
      excerpt: art.excerpt || '',
      contentHtml: initialHtml,
      paragraphs: art.paragraphs && art.paragraphs.length ? art.paragraphs : [''],
      mediaType: art.mediaType || (art.videoUrl ? 'video' : 'image'),
      imageUrl: art.imageUrl || '',
      videoUrl: art.videoUrl || '',
      imageAlt: art.imageAlt || art.title || '',
      hasThumbnail: hasThumb,
      section: art.section || 'right',
      featured: !!art.featured,
      order: art.order || 1
    })
  }

  const handleCreateNewDirectSpeakPost = () => {
    const newId = 'story-direct-speak-' + Date.now().toString(36)
    setDirectSpeakSelectedId(newId)
    setDirectSpeakForm({
      id: newId,
      title: 'Direct Speak: New Column Entry',
      category: "Director's Voice",
      attribution: 'Ms Manjulaa Kalyaan, Founder & Director',
      excerpt: "Enter a short summary or reflection of this Director's Voice piece here...",
      contentHtml: '<h2>Direct Speak</h2><p>Write your direct reflection here...</p>',
      paragraphs: ['Write your direct reflection here...'],
      mediaType: 'image',
      imageUrl: '',
      videoUrl: '',
      imageAlt: "Director's Voice",
      hasThumbnail: true,
      section: 'right',
      featured: false,
      order: 1
    })
  }

  // ─── SUBSCRIBERS & NEWSLETTER CAMPAIGN ACTIONS ───────────────────────────
  const handleToggleSubscriber = (email) => {
    setSelectedSubscribers((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    )
  }

  const handleSelectAllSubscribers = () => {
    const activeEmails = filteredSubscribers.filter((s) => s.status === 'active').map((s) => s.email)
    if (selectedSubscribers.length === activeEmails.length) {
      setSelectedSubscribers([])
    } else {
      setSelectedSubscribers(activeEmails)
    }
  }

  const handleSendCampaign = async (e) => {
    e.preventDefault()
    if (!campaignForm.subject.trim()) {
      showNotification('Please enter an email subject line', 'error')
      return
    }
    if (!campaignForm.contentHtml.trim()) {
      showNotification('Please enter email body content', 'error')
      return
    }
    if (selectedSubscribers.length === 0) {
      showNotification('Please select at least 1 subscriber to receive the broadcast', 'error')
      return
    }

    if (!window.confirm(`Send broadcast email to ${selectedSubscribers.length} recipient(s)?`)) return

    setSendingCampaign(true)
    try {
      const res = await sendNewsletterCampaign({
        subject: campaignForm.subject,
        category: campaignForm.category,
        contentHtml: campaignForm.contentHtml,
        selectedEmails: selectedSubscribers
      })
      showNotification(res.message || 'Campaign sent successfully!')
      setCampaignForm({ subject: '', category: 'Newsletter & Updates', contentHtml: '' })
      const [campData, st] = await Promise.all([fetchCampaigns(), fetchAdminStats()])
      if (campData) setCampaigns(campData)
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to send broadcast: ' + err.message, 'error')
    } finally {
      setSendingCampaign(false)
    }
  }

  const handleDeleteSubscriber = async (id, email) => {
    if (!window.confirm(`Remove subscriber ${email}?`)) return
    try {
      await deleteSubscriber(id)
      setSubscribers((prev) => prev.filter((s) => s._id !== id))
      setSelectedSubscribers((prev) => prev.filter((e) => e !== email))
      showNotification('Subscriber removed')
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to delete subscriber: ' + err.message, 'error')
    }
  }

  const handleToggleSubStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'unsubscribed' : 'active'
    try {
      await updateSubscriberStatus(id, nextStatus)
      setSubscribers((prev) =>
        prev.map((s) => (s._id === id ? { ...s, status: nextStatus } : s))
      )
      showNotification(`Subscriber marked as ${nextStatus}`)
    } catch (err) {
      showNotification('Failed to update status: ' + err.message, 'error')
    }
  }

  // ─── ACCOLADES ACTIONS ──────────────────────────────────────────────────
  const openNewAccoladeModal = () => {
    setEditingAccolade(null)
    setAccoladeForm({
      id: '',
      year: new Date().getFullYear().toString(),
      title: '',
      presenter: '',
      presentedBy: '',
      badge: '',
      shortDesc: '',
      fullDesc: '',
      imageUrl: '',
      imageLabel: '',
      isFeatured: false,
      order: accolades.timeline.length + 1
    })
    setShowAccoladeModal(true)
  }

  const openEditAccoladeModal = (acc) => {
    setEditingAccolade(acc)
    setAccoladeForm({
      id: acc.id,
      year: acc.year || '',
      title: acc.title || '',
      presenter: acc.presenter || '',
      presentedBy: acc.presentedBy || '',
      badge: acc.badge || '',
      shortDesc: acc.shortDesc || '',
      fullDesc: acc.fullDesc || '',
      imageUrl: acc.imageUrl || '',
      imageLabel: acc.imageLabel || '',
      isFeatured: !!acc.isFeatured,
      order: acc.order || 0
    })
    setShowAccoladeModal(true)
  }

  const handleSaveAccolade = async (e) => {
    e.preventDefault()
    try {
      if (editingAccolade) {
        await updateAccolade(editingAccolade.id, accoladeForm)
        showNotification('Accolade updated successfully!')
      } else {
        await createAccolade(accoladeForm)
        showNotification('Accolade added successfully!')
      }
      setShowAccoladeModal(false)
      const refreshed = await fetchAccolades()
      if (refreshed) {
        setAccolades({
          featured: refreshed.featured,
          timeline: refreshed.timeline || []
        })
      }
    } catch (err) {
      showNotification('Failed to save accolade: ' + err.message, 'error')
    }
  }

  const handleDeleteAccolade = async (id, title) => {
    if (!window.confirm(`Delete recognition milestone "${title}"?`)) return
    try {
      await deleteAccolade(id)
      showNotification('Accolade deleted successfully')
      const refreshed = await fetchAccolades()
      if (refreshed) {
        setAccolades({
          featured: refreshed.featured,
          timeline: refreshed.timeline || []
        })
      }
    } catch (err) {
      showNotification('Failed to delete accolade: ' + err.message, 'error')
    }
  }

  // ─── CERTIFICATES ACTIONS ───────────────────────────────────────────────
  const handleSaveCertificate = async (e) => {
    e.preventDefault()
    try {
      await createCertificate(certificateForm)
      showNotification('Certificate uploaded and added successfully!')
      setShowCertModal(false)
      setCertificateForm({ title: '', caption: '', year: '', imageUrl: '', order: 0 })
      const certs = await fetchCertificates()
      setCertificates(certs)
    } catch (err) {
      showNotification('Failed to add certificate: ' + err.message, 'error')
    }
  }

  const handleDeleteCert = async (id, title) => {
    if (!window.confirm(`Delete certificate "${title}"?`)) return
    try {
      await deleteCertificate(id)
      showNotification('Certificate deleted')
      setCertificates((prev) => prev.filter((c) => c._id !== id && c.id !== id))
    } catch (err) {
      showNotification('Failed to delete certificate: ' + err.message, 'error')
    }
  }

  const getEventMedia = (item) => {
    if (Array.isArray(item?.media) && item.media.length) {
      return item.media.filter((media) => media?.url)
    }
    const src = item?.imageUrl || item?.url || ''
    if (!src) return []
    return [
      {
        url: src,
        mediaType: item.mediaType === 'video' || isVideoUrl(src) ? 'video' : 'image',
        videoThumbnailUrl: item.videoThumbnailUrl || getVideoThumbnailUrl(src) || ''
      }
    ]
  }

  const blankEventForm = (order = 0) => ({
    title: '',
    caption: '',
    media: [],
    order
  })

  const handleEventMediaUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploadingImage(true)
    const uploaded = []
    try {
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i]
        const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogg|mkv)$/i.test(file.name)
        setEventUploadProgress(`Uploading ${i + 1} of ${files.length}…`)
        const url = isVideo ? await uploadMedia(file, 'video') : await uploadImage(file)
        uploaded.push({
          url,
          mediaType: isVideo ? 'video' : 'image',
          videoThumbnailUrl: isVideo ? (getVideoThumbnailUrl(url) || '') : ''
        })
      }
      setEventImageForm((prev) => ({
        ...prev,
        media: [...(prev.media || []), ...uploaded]
      }))
      showNotification(`${uploaded.length} file${uploaded.length === 1 ? '' : 's'} uploaded`)
    } catch (err) {
      showNotification('Upload failed: ' + err.message, 'error')
    } finally {
      setUploadingImage(false)
      setEventUploadProgress('')
      e.target.value = ''
    }
  }

  const handleRemoveEventMedia = (index) => {
    setEventImageForm((prev) => ({
      ...prev,
      media: (prev.media || []).filter((_, i) => i !== index)
    }))
  }

  const openEditEventModal = (item) => {
    setEditingEvent(item)
    setEventImageForm({
      title: item.title || '',
      caption: item.caption || '',
      media: getEventMedia(item),
      order: Number.isFinite(Number(item.order)) ? Number(item.order) : 0
    })
    setShowEventModal(true)
  }

  const handleDeleteEventMediaItem = async (album, index) => {
    const media = getEventMedia(album)
    if (!media[index]) return
    const id = album._id || album.id
    if (media.length <= 1) {
      if (!window.confirm(`This is the last file. Delete the event "${album.title || 'this event'}"?`)) return
      try {
        await deleteEventImage(id)
        showNotification('Event deleted')
        setEventImages((prev) => prev.filter((item) => item._id !== id && item.id !== id))
      } catch (err) {
        showNotification('Failed to delete event: ' + err.message, 'error')
      }
      return
    }
    if (!window.confirm('Remove this photo or video from the event?')) return
    try {
      const nextMedia = media
        .filter((_, i) => i !== index)
        .map((file) => ({
          url: file.url,
          mediaType: file.mediaType === 'video' || isVideoUrl(file.url) ? 'video' : 'image',
          videoThumbnailUrl: file.videoThumbnailUrl || ''
        }))
      const updated = await updateEventImage(id, {
        title: album.title || '',
        caption: album.caption || '',
        media: nextMedia,
        order: Number.isFinite(Number(album.order)) ? Number(album.order) : 0
      })
      setEventImages((prev) => prev.map((item) => (item._id === id || item.id === id ? updated : item)))
      showNotification('File removed')
    } catch (err) {
      showNotification('Failed to remove file: ' + err.message, 'error')
    }
  }

  const handleSaveEventImage = async (e) => {
    e.preventDefault()
    const title = (eventImageForm.title || '').trim()
    const media = eventImageForm.media || []
    if (!title) {
      showNotification('Please enter an event title', 'error')
      return
    }
    if (!media.length) {
      showNotification('Please upload at least one photo or video', 'error')
      return
    }
    try {
      const caption = (eventImageForm.caption || '').trim()
      const payload = {
        title,
        caption,
        media,
        order: Number.isFinite(Number(eventImageForm.order)) ? Number(eventImageForm.order) : 0
      }
      if (editingEvent?._id || editingEvent?.id) {
        await updateEventImage(editingEvent._id || editingEvent.id, payload)
        showNotification('Event gallery updated')
      } else {
        await createEventImage(payload)
        showNotification('Event added to the gallery')
      }
      setShowEventModal(false)
      setEditingEvent(null)
      setEventImageForm(blankEventForm())
      const refreshed = await fetchEventImages()
      setEventImages(Array.isArray(refreshed) ? refreshed : [])
    } catch (err) {
      showNotification('Failed to save event: ' + err.message, 'error')
    }
  }

  const handleDeleteEventImage = async (id, title) => {
    if (!window.confirm(`Delete the event "${title || 'this event'}" and all of its photos/videos?`)) return
    try {
      await deleteEventImage(id)
      showNotification('Event deleted')
      setEventImages((prev) => prev.filter((item) => item._id !== id && item.id !== id))
    } catch (err) {
      showNotification('Failed to delete event: ' + err.message, 'error')
    }
  }

  // ─── ANNOUNCEMENT ACTIONS ───────────────────────────────────────────────
  const blankAnnouncementForm = () => ({
    title: '',
    description: '',
    images: []
  })

  const handleAnnouncementImageUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploadingImage(true)
    const uploaded = []
    try {
      for (let i = 0; i < files.length; i += 1) {
        setAnnouncementUploadProgress(`Uploading ${i + 1} of ${files.length}…`)
        const url = await uploadImage(files[i])
        uploaded.push(url)
      }
      setAnnouncementForm((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...uploaded]
      }))
      showNotification(`${uploaded.length} image${uploaded.length === 1 ? '' : 's'} uploaded`)
    } catch (err) {
      showNotification('Upload failed: ' + err.message, 'error')
    } finally {
      setUploadingImage(false)
      setAnnouncementUploadProgress('')
      e.target.value = ''
    }
  }

  const handleRemoveAnnouncementImage = (index) => {
    setAnnouncementForm((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index)
    }))
  }

  const openNewAnnouncementModal = () => {
    setEditingAnnouncement(null)
    setAnnouncementForm(blankAnnouncementForm())
    setShowAnnouncementModal(true)
  }

  const openEditAnnouncementModal = (item) => {
    setEditingAnnouncement(item)
    setAnnouncementForm({
      title: item.title || '',
      description: item.description || '',
      images: Array.isArray(item.images) ? item.images : []
    })
    setShowAnnouncementModal(true)
  }

  const handleSaveAnnouncement = async (e) => {
    e.preventDefault()
    const title = (announcementForm.title || '').trim()
    const description = (announcementForm.description || '').trim()
    const images = announcementForm.images || []
    if (!title) {
      showNotification('Please enter an announcement title', 'error')
      return
    }
    if (!description) {
      showNotification('Please enter an announcement description', 'error')
      return
    }
    if (!images.length) {
      showNotification('Please upload at least one image', 'error')
      return
    }
    try {
      const payload = { title, description, images }
      if (editingAnnouncement?._id || editingAnnouncement?.id) {
        const updated = await updateAnnouncement(editingAnnouncement._id || editingAnnouncement.id, payload)
        setAnnouncements((prev) =>
          prev.map((item) => (item._id === updated._id || item.id === updated._id ? updated : item))
        )
        showNotification('Announcement updated')
      } else {
        const created = await createAnnouncement(payload)
        setAnnouncements((prev) => [created, ...prev])
        showNotification('Announcement added')
      }
      setShowAnnouncementModal(false)
      setEditingAnnouncement(null)
      setAnnouncementForm(blankAnnouncementForm())
    } catch (err) {
      showNotification('Failed to save announcement: ' + err.message, 'error')
    }
  }

  const handleDeleteAnnouncement = async (id, title) => {
    if (!window.confirm(`Delete the announcement "${title || 'this announcement'}"?`)) return
    try {
      await deleteAnnouncement(id)
      showNotification('Announcement deleted')
      setAnnouncements((prev) => prev.filter((item) => item._id !== id && item.id !== id))
    } catch (err) {
      showNotification('Failed to delete announcement: ' + err.message, 'error')
    }
  }

  const handleMoveAnnouncementToEvents = async (item) => {
    const id = item._id || item.id
    try {
      const res = await moveAnnouncementToEvents(id)
      const movedId = res?.event?._id || res?.event?.id
      setAnnouncements((prev) =>
        prev.map((entry) => (entry._id === id || entry.id === id ? res.announcement : entry))
      )
      const refreshedEvents = await fetchEventImages()
      if (Array.isArray(refreshedEvents)) {
        setEventImages(
          [...refreshedEvents].sort(
            (a, b) =>
              (Number.isFinite(Number(a.order)) ? Number(a.order) : 0) -
              (Number.isFinite(Number(b.order)) ? Number(b.order) : 0)
          )
        )
      }
      setJustMovedEventId(movedId || null)
      showNotification(`"${item.title}" moved to events`)
      setActiveTab('events')
    } catch (err) {
      showNotification('Failed to move to events: ' + err.message, 'error')
    }
  }

  // ─── FAQ ACTIONS ────────────────────────────────────────────────────────
  const openNewFaqModal = () => {
    setEditingFaq(null)
    setFaqForm({ question: '', answer: '', category: 'General', order: faqs.length + 1 })
    setShowFaqModal(true)
  }

  const openEditFaqModal = (faq) => {
    setEditingFaq(faq)
    setFaqForm({
      question: faq.question || '',
      answer: faq.answer || '',
      category: faq.category || 'General',
      order: faq.order || 0
    })
    setShowFaqModal(true)
  }

  const handleSaveFaq = async (e) => {
    e.preventDefault()
    try {
      if (editingFaq) {
        await updateFaq(editingFaq._id, faqForm)
        showNotification('FAQ updated successfully!')
      } else {
        await createFaq(faqForm)
        showNotification('New FAQ added!')
      }
      setShowFaqModal(false)
      const refreshed = await fetchFaqs()
      if (refreshed) setFaqs(refreshed)
    } catch (err) {
      showNotification('Failed to save FAQ: ' + err.message, 'error')
    }
  }

  const handleDeleteFaq = async (id) => {
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return
    try {
      await deleteFaq(id)
      showNotification('FAQ deleted successfully')
      setFaqs((prev) => prev.filter((f) => f._id !== id))
    } catch (err) {
      showNotification('Failed to delete FAQ: ' + err.message, 'error')
    }
  }

  // ─── INQUIRIES ACTIONS ──────────────────────────────────────────────────
  const handleToggleInquiryStatus = async (id, currentStatus) => {
    try {
      const nextStatus = currentStatus === 'read' ? 'pending' : 'read'
      await updateInquiryStatus(id, nextStatus)
      setInquiries((prev) =>
        prev.map((inq) => (inq._id === id ? { ...inq, status: nextStatus } : inq))
      )
      showNotification(`Marked inquiry as ${nextStatus}`)
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to update status: ' + err.message, 'error')
    }
  }

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry message?')) return
    try {
      await deleteInquiry(id)
      setInquiries((prev) => prev.filter((inq) => inq._id !== id))
      showNotification('Inquiry deleted')
      const st = await fetchAdminStats()
      if (st) setStats(st)
    } catch (err) {
      showNotification('Failed to delete inquiry: ' + err.message, 'error')
    }
  }

  // ─── CMS SETTINGS ACTIONS ────────────────────────────────────────────────
  const handleSaveSettings = async (e) => {
    e.preventDefault()
    try {
      // Strip MongoDB internals (_id, __v, createdAt, updatedAt, key) before sending
      const payload = cleanSettingsPayload(settings)
      const updated = await updateSettings(payload)
      // Merge DB response back into state (preserving any in-memory-only fields)
      setSettings((prev) => ({ ...prev, ...updated }))
      showNotification('✓ All settings saved successfully!')
    } catch (err) {
      showNotification('Failed to save settings: ' + err.message, 'error')
    }
  }


  // ─── MANAGING COMMITTEE ACTIONS ─────────────────────────────────────────
  const openNewCommitteeModal = () => {
    setEditingCommitteeMember(null)
    setCommitteeForm({
      id: '',
      name: '',
      role: 'Executive Member',
      roleCategory: 'Executive',
      designation: '',
      credentials: '',
      badge: 'EXECUTIVE MEMBER',
      colorTheme: 'burgundy',
      image: '',
      bio: '',
      tags: '',
      initials: '',
      order: committeeMembers.length + 1
    })
    setShowCommitteeModal(true)
  }

  const openEditCommitteeModal = (member) => {
    setEditingCommitteeMember(member)
    setCommitteeForm({
      id: member.id || member._id || '',
      name: member.name || '',
      role: member.role || 'Executive Member',
      roleCategory: member.roleCategory || 'Executive',
      designation: member.designation || '',
      credentials: member.credentials || '',
      badge: member.badge || 'EXECUTIVE MEMBER',
      colorTheme: member.colorTheme || 'burgundy',
      image: member.image || '',
      bio: member.bio || '',
      tags: Array.isArray(member.tags) ? member.tags.join(', ') : (member.tags || ''),
      initials: member.initials || '',
      order: member.order || 0
    })
    setShowCommitteeModal(true)
  }

  const handleSaveCommittee = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...committeeForm,
        tags: typeof committeeForm.tags === 'string'
          ? committeeForm.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : committeeForm.tags,
        initials: committeeForm.initials || (committeeForm.name ? committeeForm.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '')
      }

      if (editingCommitteeMember) {
        const id = editingCommitteeMember.id || editingCommitteeMember._id
        await updateCommitteeMember(id, payload)
        showNotification('Managing Committee member updated successfully!')
      } else {
        await createCommitteeMember(payload)
        showNotification('New Managing Committee member added!')
      }
      setShowCommitteeModal(false)
      const refreshed = await fetchCommitteeMembers()
      if (refreshed && refreshed.length > 0) {
        setCommitteeMembers(refreshed)
      } else {
        if (editingCommitteeMember) {
          setCommitteeMembers((prev) => prev.map((m) => (m.id === editingCommitteeMember.id || m._id === editingCommitteeMember._id) ? { ...m, ...payload } : m))
        } else {
          setCommitteeMembers((prev) => [...prev, { ...payload, id: payload.id || 'mem-' + Date.now() }])
        }
      }
    } catch (err) {
      showNotification('Failed to save committee member: ' + err.message, 'error')
    }
  }

  const handleDeleteCommittee = async (id, name) => {
    if (!window.confirm(`Remove "${name}" from the Managing Committee?`)) return
    try {
      await deleteCommitteeMember(id)
      showNotification('Committee member deleted successfully')
      const refreshed = await fetchCommitteeMembers()
      if (refreshed && refreshed.length > 0) {
        setCommitteeMembers(refreshed)
      } else {
        setCommitteeMembers((prev) => prev.filter((m) => m.id !== id && m._id !== id))
      }
    } catch (err) {
      showNotification('Failed to delete committee member: ' + err.message, 'error')
    }
  }

  // ─── MEDIA BUZZ & PRESS ACTIONS ──────────────────────────────────────────
  const openNewMediaBuzzModal = () => {
    setEditingMediaBuzz(null)
    setMediaBuzzForm({
      id: '',
      title: '',
      outlet: '',
      outletType: 'Print & Newspapers',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      category: 'General Coverage',
      badge: 'MEDIA SPOTLIGHT',
      image: '',
      isClipping: false,
      excerpt: '',
      readTime: '3 min read',
      tags: '',
      articleUrl: '',
      shareUrl: '',
      featured: false,
      order: mediaBuzzItems.length + 1
    })
    setShowMediaBuzzModal(true)
  }

  const openEditMediaBuzzModal = (item) => {
    setEditingMediaBuzz(item)
    setMediaBuzzForm({
      id: item.id || item._id || '',
      title: item.title || '',
      outlet: item.outlet || '',
      outletType: item.outletType || 'Print & Newspapers',
      date: item.date || '',
      category: item.category || 'General Coverage',
      badge: item.badge || 'MEDIA SPOTLIGHT',
      image: item.image || '',
      isClipping: !!item.isClipping,
      excerpt: item.excerpt || '',
      readTime: item.readTime || '3 min read',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
      articleUrl: item.articleUrl || '',
      shareUrl: item.shareUrl || '',
      featured: !!item.featured,
      order: item.order || 0
    })
    setShowMediaBuzzModal(true)
  }

  const handleSaveMediaBuzz = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...mediaBuzzForm,
        tags: typeof mediaBuzzForm.tags === 'string'
          ? mediaBuzzForm.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : mediaBuzzForm.tags
      }

      if (editingMediaBuzz) {
        const id = editingMediaBuzz.id || editingMediaBuzz._id
        await updateMediaBuzz(id, payload)
        showNotification('Media press article updated successfully!')
      } else {
        await createMediaBuzz(payload)
        showNotification('New media press article published!')
      }
      setShowMediaBuzzModal(false)
      const refreshed = await fetchMediaBuzz()
      if (refreshed && refreshed.length > 0) {
        setMediaBuzzItems(refreshed)
      } else {
        if (editingMediaBuzz) {
          setMediaBuzzItems((prev) => prev.map((m) => (m.id === editingMediaBuzz.id || m._id === editingMediaBuzz._id) ? { ...m, ...payload } : m))
        } else {
          setMediaBuzzItems((prev) => [...prev, { ...payload, id: payload.id || 'buzz-' + Date.now() }])
        }
      }
    } catch (err) {
      showNotification('Failed to save media buzz: ' + err.message, 'error')
    }
  }

  const handleDeleteMediaBuzz = async (id, title) => {
    if (!window.confirm(`Delete media press article "${title}"?`)) return
    try {
      await deleteMediaBuzz(id)
      showNotification('Media press article deleted successfully')
      const refreshed = await fetchMediaBuzz()
      if (refreshed && refreshed.length > 0) {
        setMediaBuzzItems(refreshed)
      } else {
        setMediaBuzzItems((prev) => prev.filter((m) => m.id !== id && m._id !== id))
      }
    } catch (err) {
      showNotification('Failed to delete media buzz: ' + err.message, 'error')
    }
  }

  const handleToggleFeaturedBuzz = async (item) => {
    try {
      const updated = !item.featured
      const id = item.id || item._id
      await updateMediaBuzz(id, { featured: updated })
      showNotification(`Article ${updated ? 'pinned to Featured Spotlights' : 'unpinned from Spotlight'}`)
      const refreshed = await fetchMediaBuzz()
      if (refreshed && refreshed.length > 0) {
        setMediaBuzzItems(refreshed)
      } else {
        setMediaBuzzItems((prev) => prev.map((m) => (m.id === id || m._id === id) ? { ...m, featured: updated } : m))
      }
    } catch (err) {
      showNotification('Failed to toggle spotlight: ' + err.message, 'error')
    }
  }

  // Filtered lists
  const filteredArticles = articles.filter((art) => {
    const matchesSection = articleSectionFilter === 'all' || art.section === articleSectionFilter
    const matchesSearch =
      !searchQuery ||
      art.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSection && matchesSearch
  })

  const filteredCommitteeMembers = committeeMembers.filter((mem) => {
    const matchesCategory = committeeCategoryFilter === 'all' || mem.roleCategory === committeeCategoryFilter
    const matchesSearch =
      !searchQuery ||
      mem.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.role?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.designation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.credentials?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.bio?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const filteredMediaBuzz = mediaBuzzItems.filter((item) => {
    const matchesType = mediaTypeFilter === 'all' || item.outletType === mediaTypeFilter
    const matchesSearch =
      !searchQuery ||
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.outlet?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesType && matchesSearch
  })

  const filteredSubscribers = subscribers.filter((sub) => {
    return (
      !subscriberSearch ||
      sub.email?.toLowerCase().includes(subscriberSearch.toLowerCase()) ||
      sub.name?.toLowerCase().includes(subscriberSearch.toLowerCase())
    )
  })

  const directSpeakStories = articles.filter(
    (a) =>
      a.id === 'story-encounter' ||
      a.id === 'story-direct-speak' ||
      a.category?.toLowerCase().includes('director') ||
      a.title?.toLowerCase().includes('chance encounter') ||
      a.title?.toLowerCase().includes('direct speak')
  )

  // ─── LOGIN SCREEN ────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <main className="admin-login-wrapper" role="main" aria-label="Admin Login">
        <div className="admin-login-card">
          <div className="admin-login-header">
            <span className="admin-stamp">MANAGEMENT PORTAL</span>
            <h1 className="admin-login-title">Swayamkrushi CMS</h1>
            <p className="admin-login-subtitle">
              Publish articles, manage IP visitor analytics, broadcast email newsletters & edit website settings.
            </p>
          </div>

          {authError && <div className="admin-alert admin-alert-error">{authError}</div>}

          <form onSubmit={handleLogin}>
            <div className="admin-form-group">
              <label htmlFor="adminPass">Admin Passcode</label>
              <input
                id="adminPass"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter passcode (default: swayamkrushi2026)"
                required
                className="admin-input"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="admin-btn admin-btn-primary admin-btn-block admin-btn-lg"
            >
              {authLoading ? 'Verifying Credentials...' : 'Unlock CMS Console'}
            </button>
          </form>

          <div className="admin-login-footer">
            <a href="http://localhost:5173" className="admin-back-link" target="_blank" rel="noreferrer">
              <Globe size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
              Open Public Website (Port 5173) ↗
            </a>
          </div>
        </div>
      </main>
    )
  }

  // ─── AUTHENTICATED DASHBOARD ─────────────────────────────────────────────
  return (
    <div className="admin-app">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`admin-toast admin-toast-${toast.type}`}>
          <CheckCircle2 size={16} />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Admin Masthead Bar */}
      <header className="admin-topbar">
        <div className="admin-topbar-brand">
          <ShieldCheck size={20} color="#2a9d8f" />
          <h2>SWAYAMKRUSHI MANAGEMENT CONSOLE</h2>
        </div>
        <div className="admin-topbar-actions">
          <a href="http://localhost:5173" className="admin-btn admin-btn-outline" target="_blank" rel="noreferrer">
            <ExternalLink size={14} />
            <span>View Public Site</span>
          </a>
          <button onClick={handleLogout} className="admin-btn admin-btn-danger-outline">
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="admin-body">
        {/* Navigation Sidebar */}
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <button
              className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} className="admin-nav-icon" />
              <span>Dashboard</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 size={18} className="admin-nav-icon" />
              <span>IP Visitors & Traffic</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'newsletter' ? 'active' : ''}`}
              onClick={() => setActiveTab('newsletter')}
            >
              <SendHorizontal size={18} className="admin-nav-icon" />
              <span>Newsletter & Emails ({subscribers.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'committee' ? 'active' : ''}`}
              onClick={() => setActiveTab('committee')}
            >
              <Users2 size={18} className="admin-nav-icon" />
              <span>Managing Committee ({committeeMembers.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'mediabuzz' ? 'active' : ''}`}
              onClick={() => setActiveTab('mediabuzz')}
            >
              <Newspaper size={18} className="admin-nav-icon" />
              <span>Media Buzz & Press ({mediaBuzzItems.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'articles' ? 'active' : ''}`}
              onClick={() => setActiveTab('articles')}
            >
              <FileText size={18} className="admin-nav-icon" />
              <span>Articles & Blog ({articles.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'directSpeak' ? 'active' : ''}`}
              onClick={() => setActiveTab('directSpeak')}
            >
              <Mic size={18} className="admin-nav-icon" />
              <span>Direct Speak (Director's Voice)</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'insiders' ? 'active' : ''}`}
              onClick={() => setActiveTab('insiders')}
            >
              <Video size={18} className="admin-nav-icon" />
              <span>Insiders' Views ({insiders.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'accolades' ? 'active' : ''}`}
              onClick={() => setActiveTab('accolades')}
            >
              <Award size={18} className="admin-nav-icon" />
              <span>Accolades ({accolades.timeline.length + (accolades.featured ? 1 : 0)})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'certificates' ? 'active' : ''}`}
              onClick={() => setActiveTab('certificates')}
            >
              <FileImage size={18} className="admin-nav-icon" />
              <span>Certificates & Media ({certificates.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'events' ? 'active' : ''}`}
              onClick={() => setActiveTab('events')}
            >
              <Images size={18} className="admin-nav-icon" />
              <span>Event Gallery ({eventImages.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'announcements' ? 'active' : ''}`}
              onClick={() => setActiveTab('announcements')}
            >
              <Radio size={18} className="admin-nav-icon" />
              <span>Announcements ({announcements.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'faqs' ? 'active' : ''}`}
              onClick={() => setActiveTab('faqs')}
            >
              <HelpCircle size={18} className="admin-nav-icon" />
              <span>FAQs Manager ({faqs.length})</span>
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
              onClick={() => setActiveTab('inquiries')}
            >
              <Mail size={18} className="admin-nav-icon" />
              <span>Contact Messages ({inquiries.length})</span>
              {stats.unreadInquiries > 0 && (
                <span className="admin-counter-pill">{stats.unreadInquiries}</span>
              )}
            </button>

            <button
              className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <Settings size={18} className="admin-nav-icon" />
              <span>Website Settings CMS</span>
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="admin-content-area">
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Overview & Live Analytics</h1>
                  <p className="admin-section-desc">
                    Tracking unique IP visitors, managing committee, media buzz, newsletters, published stories & messages.
                  </p>
                </div>
                <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                  <RefreshCw size={14} />
                  <span>Refresh Data</span>
                </button>
              </div>

              {/* Stats Grid */}
              <div className="admin-stats-grid">
                {/* 1. Unique IP Visitors */}
                <div className="admin-stat-card" onClick={() => setActiveTab('analytics')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#e0f2fe' }}>
                    <Users size={22} color="#0284c7" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{analytics.totalUniqueVisitors || stats.uniqueVisitors}</span>
                    <span className="admin-stat-label">Unique IP Visitors</span>
                  </div>
                  <span className="admin-stat-action">
                    Today: {analytics.todayUniqueVisitors || stats.todayUniqueVisitors} unique IPs <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 2. Newsletter Subscribers */}
                <div className="admin-stat-card" onClick={() => setActiveTab('newsletter')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#ecfdf5' }}>
                    <SendHorizontal size={22} color="#059669" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{subscribers.length}</span>
                    <span className="admin-stat-label">Newsletter Subscribers</span>
                  </div>
                  <span className="admin-stat-action">
                    Send Email Broadcast <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 2b. Managing Committee */}
                <div className="admin-stat-card" onClick={() => setActiveTab('committee')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#ede9fe' }}>
                    <Users2 size={22} color="#7c3aed" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{committeeMembers.length}</span>
                    <span className="admin-stat-label">Managing Committee</span>
                  </div>
                  <span className="admin-stat-action">
                    Manage Board & Patrons <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 2c. Media Buzz & Press */}
                <div className="admin-stat-card" onClick={() => setActiveTab('mediabuzz')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#ffedd5' }}>
                    <Newspaper size={22} color="#ea580c" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{mediaBuzzItems.length}</span>
                    <span className="admin-stat-label">Media Buzz & Press</span>
                  </div>
                  <span className="admin-stat-action">
                    Newspapers & Digital Articles <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 3. Published Articles */}
                <div className="admin-stat-card" onClick={() => setActiveTab('articles')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#fdf2f8' }}>
                    <FileText size={22} color="#db2777" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{articles.length}</span>
                    <span className="admin-stat-label">Published Stories</span>
                  </div>
                  <span className="admin-stat-action">
                    Manage with Tiptap <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 3b. Direct Speak / Director's Voice */}
                <div className="admin-stat-card" onClick={() => setActiveTab('directSpeak')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#fff1f2' }}>
                    <Mic size={22} color="#be123c" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">Director's Voice</span>
                    <span className="admin-stat-label">Direct Speak Story</span>
                  </div>
                  <span className="admin-stat-action">
                    Edit Image & Text <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 4. Insiders Video Stories */}
                <div className="admin-stat-card" onClick={() => setActiveTab('insiders')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#fae8ff' }}>
                    <Video size={22} color="#9333ea" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{insiders.length}</span>
                    <span className="admin-stat-label">Insiders' Views</span>
                  </div>
                  <span className="admin-stat-action">
                    Upload & Manage Videos <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>

                {/* 5. Contact Inquiries */}
                <div className="admin-stat-card" onClick={() => setActiveTab('inquiries')}>
                  <div className="admin-stat-icon-wrap" style={{ background: '#fef3c7' }}>
                    <Mail size={22} color="#d97706" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{inquiries.length}</span>
                    <span className="admin-stat-label">Contact Inquiries</span>
                  </div>
                  <span className="admin-stat-action">
                    {stats.unreadInquiries} New Unread <ChevronRight size={13} style={{ display: 'inline' }} />
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="admin-quick-actions">
                <h2 className="admin-subsection-title">Quick Actions</h2>
                <div className="admin-actions-row">
                  <button onClick={openNewCommitteeModal} className="admin-btn admin-btn-primary" style={{ background: '#6e1e38' }}>
                    <Plus size={15} />
                    <span>Add Committee Member</span>
                  </button>
                  <button onClick={openNewMediaBuzzModal} className="admin-btn admin-btn-primary" style={{ background: '#ea580c' }}>
                    <Plus size={15} />
                    <span>Add Media Buzz Report</span>
                  </button>
                  <button onClick={() => setActiveTab('directSpeak')} className="admin-btn admin-btn-secondary">
                    <Mic size={15} />
                    <span>Direct Speak (Director's Voice)</span>
                  </button>
                  <button onClick={openNewArticleModal} className="admin-btn admin-btn-secondary">
                    <Plus size={15} />
                    <span>Post Story (Tiptap)</span>
                  </button>
                  <button onClick={openNewInsiderModal} className="admin-btn admin-btn-secondary">
                    <Video size={15} />
                    <span>Upload Insider Video</span>
                  </button>
                  <button onClick={() => setActiveTab('newsletter')} className="admin-btn admin-btn-secondary">
                    <SendHorizontal size={15} />
                    <span>Broadcast Email to Subscribers</span>
                  </button>
                  <button onClick={() => setActiveTab('analytics')} className="admin-btn admin-btn-secondary">
                    <BarChart3 size={15} />
                    <span>View Visitor Traffic & IPs</span>
                  </button>
                  <button onClick={() => setActiveTab('settings')} className="admin-btn admin-btn-secondary">
                    <Settings size={15} />
                    <span>Edit CMS & Phone Numbers</span>
                  </button>
                </div>
              </div>

              {/* Recent Inquiries Snippet */}
              <div className="admin-recent-block">
                <div className="admin-subhead-row">
                  <h2 className="admin-subsection-title">Recent Contact Inquiries</h2>
                  <button onClick={() => setActiveTab('inquiries')} className="admin-link-btn">
                    View All ({inquiries.length}) →
                  </button>
                </div>
                {inquiries.length === 0 ? (
                  <p className="admin-empty-text">No messages received yet.</p>
                ) : (
                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Name</th>
                          <th>Email / Phone</th>
                          <th>Type</th>
                          <th>Message Preview</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inquiries.slice(0, 5).map((inq) => (
                          <tr key={inq._id}>
                            <td className="admin-nowrap">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </td>
                            <td><strong>{inq.name}</strong></td>
                            <td>
                              <div>{inq.email}</div>
                              {inq.phone && <small style={{ color: '#777' }}>{inq.phone}</small>}
                            </td>
                            <td>
                              <span className="admin-tag">{inq.type || 'General'}</span>
                            </td>
                            <td className="admin-truncate-text">{inq.message}</td>
                            <td>
                              <span className={`admin-badge-status ${inq.status === 'read' ? 'status-read' : 'status-pending'}`}>
                                {inq.status === 'read' ? 'Read' : 'New'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: VISITOR ANALYTICS & IP TRACKING */}
          {activeTab === 'analytics' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">IP-Based Visitor Analytics</h1>
                  <p className="admin-section-desc">
                    Accurate unique audience tracking based on distinct IP addresses and page interactions.
                  </p>
                </div>
                <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                  <RefreshCw size={14} />
                  <span>Refresh Traffic</span>
                </button>
              </div>

              {/* Highlight Cards */}
              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="admin-stat-icon-wrap" style={{ background: '#e0f2fe' }}>
                    <Users size={22} color="#0284c7" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{analytics.totalUniqueVisitors}</span>
                    <span className="admin-stat-label">Total Unique IP Visitors</span>
                  </div>
                  <span className="admin-stat-action">All-time unique audience</span>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon-wrap" style={{ background: '#ecfdf5' }}>
                    <Calendar size={22} color="#059669" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{analytics.todayUniqueVisitors}</span>
                    <span className="admin-stat-label">Today's Unique Visitors</span>
                  </div>
                  <span className="admin-stat-action">Distinct IPs today</span>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon-wrap" style={{ background: '#fef3c7' }}>
                    <Eye size={22} color="#d97706" />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-count">{analytics.totalPageViews}</span>
                    <span className="admin-stat-label">Total Page Views</span>
                  </div>
                  <span className="admin-stat-action">Total page hits tracked</span>
                </div>
              </div>

              {/* 7-Day Activity Trend & Top Pages Grid */}
              <div className="admin-grid-2" style={{ marginBottom: '24px' }}>
                <div className="admin-recent-block">
                  <h2 className="admin-subsection-title">7-Day Traffic Trend</h2>
                  {analytics.sevenDaysData.length === 0 ? (
                    <p className="admin-empty-text">No traffic history in the last 7 days yet.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {analytics.sevenDaysData.map((day) => (
                        <div key={day.date} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                          <span style={{ width: '90px', fontWeight: '600' }}>{day.date}</span>
                          <div style={{ flex: 1, height: '18px', background: '#f0ebe1', borderRadius: '3px', overflow: 'hidden', display: 'flex' }}>
                            <div
                              style={{
                                width: `${Math.min(100, Math.max(10, day.uniqueVisitors * 15))}%`,
                                background: '#6e1e38',
                                color: '#fff',
                                fontSize: '10px',
                                fontWeight: '700',
                                display: 'flex',
                                alignItems: 'center',
                                paddingLeft: '6px'
                              }}
                            >
                              {day.uniqueVisitors} IPs
                            </div>
                          </div>
                          <span style={{ fontSize: '12px', color: '#777', width: '70px', textAlign: 'right' }}>
                            {day.views} views
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="admin-recent-block">
                  <h2 className="admin-subsection-title">Top Visited Pages</h2>
                  {analytics.topPages.length === 0 ? (
                    <p className="admin-empty-text">No page data tracked yet.</p>
                  ) : (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Page Path</th>
                          <th>Views</th>
                          <th>Unique IPs</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.topPages.map((p) => (
                          <tr key={p.page}>
                            <td><code>{p.page}</code></td>
                            <td><strong>{p.views}</strong></td>
                            <td>{p.uniqueVisitors}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Recent Visitor Logs */}
              <div className="admin-recent-block">
                <h2 className="admin-subsection-title">Recent Visitor IP Logs</h2>
                {analytics.recentVisits.length === 0 ? (
                  <p className="admin-empty-text">No visitor logs recorded yet.</p>
                ) : (
                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Timestamp</th>
                          <th>Visitor IP</th>
                          <th>Page Visited</th>
                          <th>Device</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.recentVisits.map((v, i) => (
                          <tr key={i}>
                            <td className="admin-nowrap">{new Date(v.createdAt).toLocaleString()}</td>
                            <td><code>{v.ip}</code></td>
                            <td>{v.page}</td>
                            <td>
                              <span className="admin-tag">
                                {v.device === 'mobile' ? (
                                  <Smartphone size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                                ) : (
                                  <Monitor size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                                )}
                                {v.device}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: NEWSLETTER & SUBSCRIBERS */}
          {activeTab === 'newsletter' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Newsletter & Email Broadcasts</h1>
                  <p className="admin-section-desc">
                    Manage subscribers collected from the website footer and dispatch formatted email updates via Gmail SMTP.
                  </p>
                </div>
                <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                  <RefreshCw size={14} />
                  <span>Refresh Subscribers</span>
                </button>
              </div>

              {/* ─── EMAIL BROADCAST COMPOSER ───────────────────────── */}
              <div className="admin-quick-actions" style={{ marginBottom: '28px' }}>
                <h2 className="admin-subsection-title">
                  <SendHorizontal size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: '-3px' }} />
                  Compose Broadcast Update
                </h2>
                <p style={{ fontSize: '13px', color: '#665c54', margin: '0 0 16px 0' }}>
                  Targeted recipients: <strong>{selectedSubscribers.length}</strong> selected subscriber(s).
                </p>

                <form onSubmit={handleSendCampaign}>
                  <div className="admin-grid-2">
                    <div className="admin-form-group">
                      <label>Email Subject Line *</label>
                      <input
                        type="text"
                        required
                        value={campaignForm.subject}
                        onChange={(e) => setCampaignForm({ ...campaignForm, subject: e.target.value })}
                        placeholder="e.g. Swayamkrushi Autumn Highlights & Upcoming Annual Sports Day"
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Category / Banner Tag</label>
                      <select
                        value={campaignForm.category}
                        onChange={(e) => setCampaignForm({ ...campaignForm, category: e.target.value })}
                        className="admin-select"
                      >
                        <option value="Newsletter & Updates">Newsletter & Updates</option>
                        <option value="Milestone & Event Announcement">Milestone & Event Announcement</option>
                        <option value="Annual Progress Report">Annual Progress Report</option>
                        <option value="Sponsorship & Support Appeal">Sponsorship & Support Appeal</option>
                        <option value="Urgent Notice">Urgent Notice</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Broadcast Message Body (Tiptap Editor) *</label>
                    <TiptapEditor
                      content={campaignForm.contentHtml}
                      onChange={(html) => setCampaignForm((prev) => ({ ...prev, contentHtml: html }))}
                      placeholder="Write your email update here... You can format text, embed Cloudinary photos, and add links."
                    />
                  </div>

                  <div className="admin-form-actions">
                    <button
                      type="submit"
                      disabled={sendingCampaign || selectedSubscribers.length === 0}
                      className="admin-btn admin-btn-primary admin-btn-lg"
                    >
                      <Send size={16} />
                      <span>{sendingCampaign ? 'Sending Email via SMTP...' : `Send Broadcast to ${selectedSubscribers.length} Recipient(s)`}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* ─── SUBSCRIBERS TABLE ──────────────────────────────── */}
              <div className="admin-recent-block" style={{ marginBottom: '28px' }}>
                <div className="admin-subhead-row">
                  <div>
                    <h2 className="admin-subsection-title">Subscribed Audience ({subscribers.length})</h2>
                    <p style={{ fontSize: '13px', color: '#776e65', margin: 0 }}>
                      Select specific subscribers or click 'Select All' to include them in email campaigns.
                    </p>
                  </div>

                  <div className="admin-btn-group">
                    <button
                      type="button"
                      onClick={handleSelectAllSubscribers}
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                    >
                      {selectedSubscribers.length === filteredSubscribers.filter((s) => s.status === 'active').length ? (
                        <>
                          <CheckSquare size={13} />
                          <span>Deselect All</span>
                        </>
                      ) : (
                        <>
                          <Square size={13} />
                          <span>Select All Active</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="admin-search-group" style={{ marginBottom: '14px', maxWidth: '300px' }}>
                  <input
                    type="text"
                    placeholder="Search subscribers by email..."
                    value={subscriberSearch}
                    onChange={(e) => setSubscriberSearch(e.target.value)}
                    className="admin-input"
                  />
                </div>

                {filteredSubscribers.length === 0 ? (
                  <p className="admin-empty-text">No subscribers found.</p>
                ) : (
                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th style={{ width: '40px' }}>Select</th>
                          <th>Subscriber Email</th>
                          <th>Source</th>
                          <th>Status</th>
                          <th>Date Subscribed</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredSubscribers.map((sub) => {
                          const isSelected = selectedSubscribers.includes(sub.email)
                          return (
                            <tr key={sub._id}>
                              <td>
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => handleToggleSubscriber(sub.email)}
                                  disabled={sub.status !== 'active'}
                                />
                              </td>
                              <td>
                                <strong>{sub.email}</strong>
                                {sub.name && <div style={{ fontSize: '12px', color: '#777' }}>{sub.name}</div>}
                              </td>
                              <td><span className="admin-tag">{sub.source || 'footer'}</span></td>
                              <td>
                                <span className={`admin-badge-status ${sub.status === 'active' ? 'status-read' : 'status-pending'}`}>
                                  {sub.status === 'active' ? 'Active' : 'Unsubscribed'}
                                </span>
                              </td>
                              <td className="admin-nowrap">{new Date(sub.createdAt).toLocaleDateString()}</td>
                              <td>
                                <div className="admin-btn-group">
                                  <button
                                    onClick={() => handleToggleSubStatus(sub._id, sub.status)}
                                    className="admin-btn-action admin-btn-edit"
                                    title="Toggle status"
                                  >
                                    {sub.status === 'active' ? 'Unsubscribe' : 'Reactivate'}
                                  </button>
                                  <button
                                    onClick={() => handleDeleteSubscriber(sub._id, sub.email)}
                                    className="admin-btn-action admin-btn-delete"
                                    title="Delete subscriber"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* ─── CAMPAIGN HISTORY ──────────────────────────────── */}
              <div className="admin-recent-block">
                <h2 className="admin-subsection-title">Past Broadcast History ({campaigns.length})</h2>
                {campaigns.length === 0 ? (
                  <p className="admin-empty-text">No email campaigns dispatched yet.</p>
                ) : (
                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Date Sent</th>
                          <th>Subject Line</th>
                          <th>Category</th>
                          <th>Recipients</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {campaigns.map((camp) => (
                          <tr key={camp._id}>
                            <td className="admin-nowrap">{new Date(camp.createdAt).toLocaleString()}</td>
                            <td><strong>{camp.subject}</strong></td>
                            <td><span className="admin-tag">{camp.category}</span></td>
                            <td>{camp.recipientCount} emails</td>
                            <td>
                              <span className="admin-badge-status status-read">
                                <Check size={11} style={{ display: 'inline', marginRight: '3px' }} />
                                Delivered
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: MANAGING COMMITTEE */}
          {activeTab === 'committee' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Managing Committee & Governance</h1>
                  <p className="admin-section-desc">
                    Manage committee members, patrons, executive governance, designations, credentials, bios, and portraits.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                    <RefreshCw size={14} />
                    <span>Refresh</span>
                  </button>
                  <button onClick={openNewCommitteeModal} className="admin-btn admin-btn-primary" style={{ background: '#6e1e38' }}>
                    <Plus size={15} />
                    <span>Add Committee Member</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="admin-filter-bar">
                <div className="admin-filter-group">
                  <label>Category Filter:</label>
                  <select
                    value={committeeCategoryFilter}
                    onChange={(e) => setCommitteeCategoryFilter(e.target.value)}
                    className="admin-select"
                  >
                    <option value="all">All Categories ({committeeMembers.length})</option>
                    <option value="Founder">Founder Director</option>
                    <option value="Patron">Patrons</option>
                    <option value="Presidency">Presidency & Vice Presidents</option>
                    <option value="Secretariat">Secretariat</option>
                    <option value="Executive">Executive Board</option>
                    <option value="General">General Members</option>
                  </select>
                </div>
                <div className="admin-search-group">
                  <div style={{ position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: '#8c8278' }} />
                    <input
                      type="text"
                      placeholder="Search by name, role, designation..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="admin-input"
                      style={{ paddingLeft: '32px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Committee Members Table */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Portrait</th>
                      <th>Name & Role</th>
                      <th>Category</th>
                      <th>Designation & Credentials</th>
                      <th>Bio Preview</th>
                      <th>Order</th>
                      <th style={{ width: '110px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCommitteeMembers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="admin-table-empty">
                          No committee members found matching criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredCommitteeMembers.map((mem) => {
                        const themeColor = mem.colorTheme === 'gold' ? '#d97706' : mem.colorTheme === 'indigo' ? '#4f46e5' : mem.colorTheme === 'slate' ? '#475569' : '#6e1e38'
                        return (
                          <tr key={mem.id || mem._id}>
                            <td>
                              {mem.image ? (
                                <img
                                  src={mem.image}
                                  alt={mem.name}
                                  style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: `2px solid ${themeColor}` }}
                                />
                              ) : (
                                <div
                                  style={{
                                    width: '42px',
                                    height: '42px',
                                    borderRadius: '50%',
                                    background: themeColor,
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    letterSpacing: '1px'
                                  }}
                                >
                                  {mem.initials || (mem.name ? mem.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : 'SK')}
                                </div>
                              )}
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#2d161e', fontSize: '14px' }}>{mem.name}</div>
                              <div style={{ fontSize: '12px', color: themeColor, fontWeight: 600 }}>{mem.role}</div>
                              {mem.badge && (
                                <span className="admin-tag" style={{ fontSize: '10px', marginTop: '2px', background: '#f5f0eb' }}>
                                  {mem.badge}
                                </span>
                              )}
                            </td>
                            <td>
                              <span className="admin-tag" style={{ color: themeColor, borderColor: themeColor }}>
                                {mem.roleCategory || 'Executive'}
                              </span>
                            </td>
                            <td>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: '#333' }}>{mem.designation || '—'}</div>
                              {mem.credentials && (
                                <div style={{ fontSize: '11.5px', color: '#776e65', marginTop: '2px' }}>{mem.credentials}</div>
                              )}
                            </td>
                            <td className="admin-truncate-text" style={{ maxWidth: '240px', fontSize: '12px' }}>
                              {mem.bio}
                            </td>
                            <td>
                              <span className="admin-tag">{mem.order || 0}</span>
                            </td>
                            <td className="admin-nowrap">
                              <button
                                onClick={() => openEditCommitteeModal(mem)}
                                className="admin-btn-icon admin-btn-edit"
                                title="Edit Member"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteCommittee(mem.id || mem._id, mem.name)}
                                className="admin-btn-icon admin-btn-delete"
                                title="Delete Member"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: MEDIA BUZZ & PRESS */}
          {activeTab === 'mediabuzz' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Media Buzz & Press Coverage</h1>
                  <p className="admin-section-desc">
                    Manage newspaper clippings, digital media features, regional press coverage and external links.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                    <RefreshCw size={14} />
                    <span>Refresh</span>
                  </button>
                  <button onClick={openNewMediaBuzzModal} className="admin-btn admin-btn-primary" style={{ background: '#ea580c' }}>
                    <Plus size={15} />
                    <span>Add Media Buzz Report</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="admin-filter-bar">
                <div className="admin-filter-group">
                  <label>Outlet Type:</label>
                  <select
                    value={mediaTypeFilter}
                    onChange={(e) => setMediaTypeFilter(e.target.value)}
                    className="admin-select"
                  >
                    <option value="all">All Outlets ({mediaBuzzItems.length})</option>
                    <option value="Print & Newspapers">Print & Newspapers</option>
                    <option value="Digital & Magazines">Digital & Magazines</option>
                    <option value="TV & Broadcast">TV & Broadcast</option>
                    <option value="Radio & Podcasts">Radio & Podcasts</option>
                  </select>
                </div>
                <div className="admin-search-group">
                  <div style={{ position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: '#8c8278' }} />
                    <input
                      type="text"
                      placeholder="Search headlines, outlets, topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="admin-input"
                      style={{ paddingLeft: '32px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Media Buzz Table */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: '70px' }}>Media</th>
                      <th>Headline & Outlet</th>
                      <th>Type & Category</th>
                      <th>Date / Read</th>
                      <th>Excerpt Preview</th>
                      <th>Spotlight</th>
                      <th style={{ width: '120px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMediaBuzz.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="admin-table-empty">
                          No media coverage articles found matching criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredMediaBuzz.map((item) => (
                        <tr key={item.id || item._id}>
                          <td>
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.title}
                                style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #d4cdc3' }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: '56px',
                                  height: '40px',
                                  borderRadius: '4px',
                                  background: item.isClipping ? '#fef3c7' : '#f5f0eb',
                                  border: '1px dashed #c4b5a5',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: '#776e65',
                                  fontSize: '11px',
                                  fontWeight: 600
                                }}
                              >
                                {item.isClipping ? 'Clipping' : 'Article'}
                              </div>
                            )}
                          </td>
                          <td>
                            <div style={{ fontWeight: 700, color: '#2d161e', fontSize: '13.5px', marginBottom: '2px' }}>
                              {item.title}
                            </div>
                            <div style={{ fontSize: '12px', color: '#ea580c', fontWeight: 600 }}>
                              📰 {item.outlet}
                            </div>
                            {item.badge && (
                              <span className="admin-tag" style={{ fontSize: '10px', marginTop: '2px', background: '#fff7ed', color: '#ea580c', borderColor: '#fed7aa' }}>
                                {item.badge}
                              </span>
                            )}
                          </td>
                          <td>
                            <span className="admin-tag">{item.outletType || 'Print'}</span>
                            <div style={{ fontSize: '11px', color: '#777', marginTop: '3px' }}>{item.category}</div>
                          </td>
                          <td className="admin-nowrap">
                            <div style={{ fontSize: '12px', fontWeight: 600 }}>{item.date}</div>
                            <div style={{ fontSize: '11px', color: '#888' }}>{item.readTime || 'Report'}</div>
                          </td>
                          <td className="admin-truncate-text" style={{ maxWidth: '220px', fontSize: '12px' }}>
                            {item.excerpt}
                          </td>
                          <td>
                            <button
                              onClick={() => handleToggleFeaturedBuzz(item)}
                              className={`admin-btn-icon ${item.featured ? 'admin-btn-star-active' : ''}`}
                              title={item.featured ? 'Pinned in Spotlight Banner' : 'Pin to Spotlight'}
                              style={{ color: item.featured ? '#d97706' : '#9ca3af' }}
                            >
                              <Star size={16} fill={item.featured ? '#d97706' : 'none'} />
                            </button>
                          </td>
                          <td className="admin-nowrap">
                            {item.articleUrl && (
                              <a
                                href={item.articleUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="admin-btn-icon"
                                title="Open Live Media Link"
                                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}
                            <button
                              onClick={() => openEditMediaBuzzModal(item)}
                              className="admin-btn-icon admin-btn-edit"
                              title="Edit Article"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteMediaBuzz(item.id || item._id, item.title)}
                              className="admin-btn-icon admin-btn-delete"
                              title="Delete Article"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ARTICLES & STORIES MANAGER */}
          {activeTab === 'articles' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Articles & News Editor</h1>
                  <p className="admin-section-desc">
                    Write, edit, format with Tiptap, upload images to Cloudinary, and publish stories to the frontpage.
                  </p>
                </div>
                <button onClick={openNewArticleModal} className="admin-btn admin-btn-primary">
                  <Plus size={15} />
                  <span>Write New Article</span>
                </button>
              </div>

              {/* Filters and Search Bar */}
              <div className="admin-filter-bar">
                <div className="admin-filter-group">
                  <label>Section Placement:</label>
                  <select
                    value={articleSectionFilter}
                    onChange={(e) => setArticleSectionFilter(e.target.value)}
                    className="admin-select"
                  >
                    <option value="all">All Sections ({articles.length})</option>
                    <option value="left">Left Column (The Compass)</option>
                    <option value="main">Center / Main Headlines</option>
                    <option value="right">Right Column (The Chronicle)</option>
                    <option value="feature">Featured Highlights</option>
                  </select>
                </div>
                <div className="admin-search-group">
                  <div style={{ position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: '10px', top: '12px', color: '#8c8278' }} />
                    <input
                      type="text"
                      placeholder="Search articles by title or keyword..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="admin-input"
                      style={{ paddingLeft: '32px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Articles Table */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Thumb</th>
                      <th>Title & Excerpt</th>
                      <th>Category</th>
                      <th>Section</th>
                      <th>Attribution</th>
                      <th>Order</th>
                      <th style={{ width: '130px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredArticles.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="admin-table-empty">
                          No articles found matching filter.
                        </td>
                      </tr>
                    ) : (
                      filteredArticles.map((art) => {
                        const isVideo = art.mediaType === 'video' || Boolean(art.videoUrl)
                        return (
                          <tr key={art.id || art._id}>
                            <td>
                              {art.imageUrl ? (
                                <div style={{ position: 'relative', width: '48px', height: '36px', display: 'inline-block' }}>
                                  <img src={art.imageUrl} alt="" className="admin-table-thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                  {isVideo && (
                                    <span style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '3px', color: '#fff' }}>
                                      <Play size={13} fill="#fff" />
                                    </span>
                                  )}
                                </div>
                              ) : isVideo ? (
                                <div className="admin-table-thumb-placeholder" style={{ background: '#2a1a1e', color: '#e03131' }}>
                                  <Video size={18} color="#e03131" />
                                </div>
                              ) : (
                                <div className="admin-table-thumb-placeholder">
                                  <FileText size={18} color="#8c8278" />
                                </div>
                              )}
                            </td>
                            <td>
                              <strong className="admin-item-title">{art.title}</strong>
                              <p className="admin-item-snippet">{art.excerpt}</p>
                              {((art.imageAlt !== undefined ? art.imageAlt : (DEFAULT_ARTICLE_CAPTIONS[art.id] || DEFAULT_ARTICLE_CAPTIONS[art._id]))) && (
                                <p style={{ fontSize: '11px', color: '#6e1e38', fontStyle: 'italic', margin: '4px 0 0 0' }}>
                                  <strong style={{ fontStyle: 'normal', color: '#444' }}>Caption: </strong>
                                  "{art.imageAlt !== undefined ? art.imageAlt : (DEFAULT_ARTICLE_CAPTIONS[art.id] || DEFAULT_ARTICLE_CAPTIONS[art._id])}"
                                </p>
                              )}
                              <div style={{ display: 'flex', gap: '6px', marginTop: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
                                {art.featured && (
                                  <span className="admin-badge-featured">
                                    <Star size={10} style={{ display: 'inline', marginRight: '3px' }} />
                                    FEATURED
                                  </span>
                                )}
                                {isVideo && (
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', background: '#6e1e38', color: '#fff', padding: '2px 6px', borderRadius: '3px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px' }}>
                                    <Play size={9} fill="#fff" /> VIDEO STORY
                                  </span>
                                )}
                              </div>
                            </td>
                            <td><span className="admin-tag">{art.category}</span></td>
                            <td>
                              <span className="admin-section-pill">{art.section || 'main'}</span>
                            </td>
                            <td style={{ color: '#777' }}>{art.attribution}</td>
                            <td>{art.order}</td>
                            <td>
                              <div className="admin-btn-group">
                                <button
                                  onClick={() => openEditArticleModal(art)}
                                  className="admin-btn-action admin-btn-edit"
                                  title="Edit with Tiptap"
                                >
                                  <Edit3 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteArticle(art.id || art._id, art.title)}
                                  className="admin-btn-action admin-btn-delete"
                                  title="Delete Article"
                                >
                                  <Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: DIRECT SPEAK & DIRECTOR'S VOICE DEDICATED PAGE */}
          {activeTab === 'directSpeak' && (
            <div className="admin-tab-content admin-direct-speak-container">
              {/* Header Banner */}
              <div className="admin-direct-speak-header-banner">
                <div className="admin-ds-header-left">
                  <span className="admin-ds-badge">
                    <Mic size={12} />
                    Director's Voice & Direct Speak
                  </span>
                  <h1 className="admin-ds-title">Direct Speak Editorial & Page Manager</h1>
                  <p className="admin-ds-desc">
                    Dedicated editor for the Director's Voice section ("Chance Encounter That Changed My Life" & "Direct Speak"). Manage the page headline, hero archival photo, summary excerpt, author attribution, and rich formatted text.
                  </p>
                </div>
                <div className="admin-ds-header-actions">
                  <div className="admin-ds-mode-selector">
                    <button
                      type="button"
                      className={`admin-ds-mode-btn ${directSpeakViewMode === 'split' ? 'active' : ''}`}
                      onClick={() => setDirectSpeakViewMode('split')}
                    >
                      <Layers size={13} />
                      Split View
                    </button>
                    <button
                      type="button"
                      className={`admin-ds-mode-btn ${directSpeakViewMode === 'editor' ? 'active' : ''}`}
                      onClick={() => setDirectSpeakViewMode('editor')}
                    >
                      <Edit3 size={13} />
                      Editor Only
                    </button>
                    <button
                      type="button"
                      className={`admin-ds-mode-btn ${directSpeakViewMode === 'preview' ? 'active' : ''}`}
                      onClick={() => setDirectSpeakViewMode('preview')}
                    >
                      <Eye size={13} />
                      Live Preview
                    </button>
                  </div>

                  <a
                    href="http://localhost:5173/#/article/story-encounter"
                    target="_blank"
                    rel="noreferrer"
                    className="admin-btn admin-btn-outline"
                    style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#ffffff' }}
                  >
                    <ExternalLink size={14} />
                    <span>View on Website</span>
                  </a>

                  <button
                    onClick={handleSaveDirectSpeak}
                    disabled={savingDirectSpeak}
                    className="admin-btn admin-btn-primary"
                    style={{ background: '#d4af37', color: '#1b1418', fontWeight: 700 }}
                  >
                    {savingDirectSpeak ? <RefreshCw size={14} className="spin" /> : <Check size={14} />}
                    <span>{savingDirectSpeak ? 'Saving...' : 'Save & Publish'}</span>
                  </button>
                </div>
              </div>

              {/* Story Switcher Bar */}
              <div className="admin-ds-switcher-bar">
                <div className="admin-ds-switcher-pills">
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#6e1e38', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Select Story:
                  </span>
                  {directSpeakStories.length > 0 ? (
                    directSpeakStories.map((st) => (
                      <button
                        key={st.id || st._id}
                        type="button"
                        className={`admin-ds-pill ${(directSpeakForm.id === st.id || directSpeakForm._id === st._id) ? 'active' : ''}`}
                        onClick={() => handleSelectDirectSpeakArticle(st)}
                      >
                        <FileText size={13} />
                        <span>{st.title || 'Untitled Direct Speak'}</span>
                      </button>
                    ))
                  ) : (
                    <button
                      type="button"
                      className="admin-ds-pill active"
                    >
                      <FileText size={13} />
                      <span>Chance Encounter That Changed My Life</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCreateNewDirectSpeakPost}
                  className="admin-btn admin-btn-secondary"
                  style={{ fontSize: '12px', padding: '5px 12px' }}
                >
                  <Plus size={13} />
                  <span>+ New Direct Speak Entry</span>
                </button>
              </div>

              {/* Main Grid: Editor & Preview */}
              <div className={`admin-ds-main-grid mode-${directSpeakViewMode}`}>
                {/* LEFT: EDITORIAL FORM */}
                {(directSpeakViewMode === 'split' || directSpeakViewMode === 'editor') && (
                  <div className="admin-ds-editor-column">
                    {/* 1. Metadata & Headings */}
                    <div className="admin-ds-card">
                      <h3 className="admin-ds-card-title">
                        <Edit3 size={16} color="#6e1e38" />
                        1. Headline & Editorial Metadata
                      </h3>
                      <div className="admin-form-group">
                        <label>Article Title / Headline *</label>
                        <input
                          type="text"
                          value={directSpeakForm.title}
                          onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, title: e.target.value }))}
                          placeholder="e.g. Chance Encounter That Changed My Life"
                          className="admin-input"
                          required
                        />
                      </div>

                      <div className="admin-form-row">
                        <div className="admin-form-group">
                          <label>Category / Series Tag *</label>
                          <input
                            type="text"
                            value={directSpeakForm.category}
                            onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, category: e.target.value }))}
                            placeholder="e.g. Director's Voice"
                            className="admin-input"
                          />
                        </div>
                        <div className="admin-form-group">
                          <label>Author Attribution / Byline *</label>
                          <input
                            type="text"
                            value={directSpeakForm.attribution}
                            onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, attribution: e.target.value }))}
                            placeholder="e.g. Ms Manjulaa Kalyaan, Founder & Director"
                            className="admin-input"
                          />
                        </div>
                      </div>

                      <div className="admin-form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <label style={{ margin: 0 }}>Lead Summary / Excerpt *</label>
                          <span style={{ fontSize: '12px', color: '#6e1e38', background: '#fbf4f6', border: '1px solid #f2d2dc', padding: '2px 9px', borderRadius: '12px', fontWeight: 600 }}>
                            {(directSpeakForm.excerpt || '').length} characters &bull; {(directSpeakForm.excerpt?.trim() ? directSpeakForm.excerpt.trim().split(/\s+/).filter(Boolean).length : 0)} words added
                          </span>
                        </div>
                        <textarea
                          rows={4}
                          value={directSpeakForm.excerpt}
                          onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                          placeholder="Opening reflection / summary paragraph..."
                          className="admin-textarea"
                          style={{ minHeight: '90px', resize: 'vertical', lineHeight: '1.5' }}
                        />
                      </div>
                    </div>

                    {/* 2. Hero Visual / Image & Video Management */}
                    <div className="admin-ds-card">
                      <h3 className="admin-ds-card-title">
                        {directSpeakForm.mediaType === 'video' ? <Video size={16} color="#6e1e38" /> : <FileImage size={16} color="#6e1e38" />}
                        2. Hero Media (Photo or Video Story)
                      </h3>

                      <div className="admin-thumb-toggle-header">
                        <span className="admin-thumb-toggle-label">Hero Display Format:</span>
                        <div className="admin-thumb-toggle-switch">
                          <button
                            type="button"
                            className={`admin-toggle-pill ${directSpeakForm.hasThumbnail !== false && directSpeakForm.mediaType !== 'video' ? 'active-yes' : ''}`}
                            onClick={() => setDirectSpeakForm((prev) => ({ ...prev, hasThumbnail: true, mediaType: 'image' }))}
                          >
                            <FileImage size={12} />
                            Photo Image
                          </button>
                          <button
                            type="button"
                            className={`admin-toggle-pill ${directSpeakForm.hasThumbnail !== false && directSpeakForm.mediaType === 'video' ? 'active-yes' : ''}`}
                            onClick={() => setDirectSpeakForm((prev) => ({ ...prev, hasThumbnail: true, mediaType: 'video' }))}
                          >
                            <Video size={12} />
                            Video Story
                          </button>
                          <button
                            type="button"
                            className={`admin-toggle-pill ${directSpeakForm.hasThumbnail === false ? 'active-no' : ''}`}
                            onClick={() => setDirectSpeakForm((prev) => ({ ...prev, hasThumbnail: false }))}
                          >
                            <X size={12} />
                            Text Only
                          </button>
                        </div>
                      </div>

                      {directSpeakForm.hasThumbnail === false ? (
                        <div className="admin-no-thumb-banner">
                          <AlertCircle size={20} className="admin-no-thumb-icon" />
                          <div>
                            <strong>Text-Only Column Mode Active</strong>
                            <p>This Director's Voice page will display clean broadsheet typography without a top hero banner photo or video.</p>
                          </div>
                        </div>
                      ) : directSpeakForm.mediaType === 'video' ? (
                        <div className="admin-ds-media-box">
                          <div className="admin-ds-media-preview-wrap" style={{ background: '#000' }}>
                            {directSpeakForm.videoUrl ? (
                              <video
                                src={getDeliveryVideoUrl(directSpeakForm.videoUrl)}
                                poster={directSpeakForm.imageUrl}
                                controls
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                              />
                            ) : (
                              <div className="admin-ds-media-empty">
                                <Video size={32} color="#8c8278" />
                                <span style={{ display: 'block', marginTop: '6px' }}>No Video Uploaded</span>
                              </div>
                            )}
                          </div>

                          <div className="admin-ds-media-controls">
                            <div className="admin-ds-media-btn-row">
                              <label className="admin-btn admin-btn-primary" style={{ cursor: 'pointer', margin: 0 }}>
                                <Upload size={14} />
                                <span>{uploadingVideo ? 'Uploading Video to Cloudinary...' : 'Upload Video File'}</span>
                                <input
                                  type="file"
                                  accept="video/mp4,video/webm,video/ogg,video/quicktime"
                                  style={{ display: 'none' }}
                                  disabled={uploadingVideo}
                                  onChange={(e) => handleArticleVideoUpload(e, setDirectSpeakForm, 'videoUrl')}
                                />
                              </label>

                              {directSpeakForm.videoUrl && (
                                <button
                                  type="button"
                                  className="admin-btn admin-btn-danger-outline"
                                  onClick={() => setDirectSpeakForm((prev) => ({ ...prev, videoUrl: '' }))}
                                >
                                  <Trash2 size={13} />
                                  <span>Reset Video</span>
                                </button>
                              )}
                            </div>

                            <div className="admin-form-group" style={{ marginBottom: '8px' }}>
                              <label style={{ fontSize: '11px' }}>Video URL (Cloudinary or MP4 CDN)</label>
                              <input
                                type="text"
                                value={directSpeakForm.videoUrl}
                                onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, videoUrl: e.target.value, mediaType: 'video' }))}
                                placeholder="https://res.cloudinary.com/.../video.mp4"
                                className="admin-input"
                                style={{ fontSize: '12px' }}
                              />
                            </div>

                            <div className="admin-form-group" style={{ marginBottom: '8px' }}>
                              <label style={{ fontSize: '11px' }}>Optional Video Poster / Thumbnail Photo</label>
                              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <input
                                  type="text"
                                  value={directSpeakForm.imageUrl}
                                  onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
                                  placeholder="Poster image URL..."
                                  className="admin-input"
                                  style={{ fontSize: '12px', flex: 1 }}
                                />
                                <label className="admin-btn admin-btn-secondary" style={{ cursor: 'pointer', margin: 0, padding: '6px 10px', fontSize: '11px' }}>
                                  <Upload size={12} /> Poster
                                  <input
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    disabled={uploadingImage}
                                    onChange={(e) => handleFileUpload(e, setDirectSpeakForm, 'imageUrl')}
                                  />
                                </label>
                              </div>
                            </div>

                            <div className="admin-form-group" style={{ marginBottom: 0 }}>
                              <label style={{ fontSize: '11px' }}>Video Caption / Title</label>
                              <input
                                type="text"
                                value={directSpeakForm.imageAlt}
                                onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, imageAlt: e.target.value }))}
                                placeholder="e.g. Director's Special Address & Reflections"
                                className="admin-input"
                                style={{ fontSize: '12px' }}
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="admin-ds-media-box">
                          <div className="admin-ds-media-preview-wrap">
                            {directSpeakForm.imageUrl ? (
                              <img src={directSpeakForm.imageUrl} alt="" className="admin-ds-media-img" />
                            ) : (
                              <div className="admin-ds-media-empty">
                                <FileImage size={32} color="#8c8278" />
                                <span style={{ display: 'block', marginTop: '6px' }}>Default Archival Portrait</span>
                              </div>
                            )}
                          </div>

                          <div className="admin-ds-media-controls">
                            <div className="admin-ds-media-btn-row">
                              <label className="admin-btn admin-btn-primary" style={{ cursor: 'pointer', margin: 0 }}>
                                <Upload size={14} />
                                <span>{uploadingImage ? 'Uploading to Cloudinary...' : 'Upload New Photo'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  style={{ display: 'none' }}
                                  disabled={uploadingImage}
                                  onChange={(e) => handleFileUpload(e, setDirectSpeakForm, 'imageUrl')}
                                />
                              </label>

                              {directSpeakForm.imageUrl && (
                                <button
                                  type="button"
                                  className="admin-btn admin-btn-secondary"
                                  onClick={() => handleOpenCropModal(
                                    directSpeakForm.imageUrl,
                                    'imageUrl',
                                    setDirectSpeakForm,
                                    "Crop Director's Portrait",
                                    'Reposition and crop photo to focus on the Director.'
                                  )}
                                >
                                  <Crop size={14} />
                                  <span>Crop Photo</span>
                                </button>
                              )}

                              {directSpeakForm.imageUrl && (
                                <button
                                  type="button"
                                  className="admin-btn admin-btn-danger-outline"
                                  onClick={() => setDirectSpeakForm((prev) => ({ ...prev, imageUrl: '' }))}
                                >
                                  <Trash2 size={13} />
                                  <span>Reset</span>
                                </button>
                              )}
                            </div>

                            <div className="admin-form-group" style={{ marginBottom: '8px' }}>
                              <label style={{ fontSize: '11px' }}>Image URL (Cloudinary or Web)</label>
                              <input
                                type="text"
                                value={directSpeakForm.imageUrl}
                                onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
                                placeholder="https://res.cloudinary.com/..."
                                className="admin-input"
                                style={{ fontSize: '12px' }}
                              />
                            </div>

                            <div className="admin-form-group" style={{ marginBottom: 0 }}>
                              <label style={{ fontSize: '11px' }}>Image Caption / Alt Text</label>
                              <input
                                type="text"
                                value={directSpeakForm.imageAlt}
                                onChange={(e) => setDirectSpeakForm((prev) => ({ ...prev, imageAlt: e.target.value }))}
                                placeholder="e.g. Ms Manjulaa Kalyaan at Swayamkrushi"
                                className="admin-input"
                                style={{ fontSize: '12px' }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 3. Full Rich Text Body (Tiptap Editor) */}
                    <div className="admin-ds-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <h3 className="admin-ds-card-title" style={{ margin: 0, padding: 0, border: 'none' }}>
                          <Sparkles size={16} color="#6e1e38" />
                          3. Full Story & Reflections (Tiptap Rich Editor)
                        </h3>
                        <span style={{ fontSize: '11.5px', color: '#776e65', fontWeight: 600 }}>
                          {directSpeakForm.contentHtml ? directSpeakForm.contentHtml.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length : 0} words
                        </span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#776e65', margin: '0 0 12px 0' }}>
                        Use formatting tools below to format paragraphs, add section subtitles (H2, H3), blockquotes, lists, embed photos directly, and format Director's reflections.
                      </p>
                      <TiptapEditor
                        content={directSpeakForm.contentHtml}
                        onChange={(html) => setDirectSpeakForm((prev) => ({ ...prev, contentHtml: html }))}
                        placeholder="Write the full Director's Voice / Direct Speak reflections..."
                      />
                    </div>
                  </div>
                )}

                {/* RIGHT: LIVE BROADSHEET PREVIEW */}
                {(directSpeakViewMode === 'split' || directSpeakViewMode === 'preview') && (
                  <div className="admin-ds-preview-column">
                    <div className="admin-ds-broadsheet-preview">
                      <div className="admin-ds-preview-top-bar">
                        <span className="admin-ds-preview-label">
                          <Eye size={12} style={{ display: 'inline', marginRight: '5px' }} />
                          Live Broad-sheet Preview
                        </span>
                        <span style={{ fontSize: '11px', color: '#8c8278' }}>
                          Matches Frontpage / Article View
                        </span>
                      </div>

                      {/* Breadcrumb */}
                      <nav className="admin-ds-bs-breadcrumb">
                        <span>← Back</span>
                        <span>/</span>
                        <span>Home</span>
                        <span>/</span>
                        <span style={{ color: '#6e1e38', fontWeight: 700 }}>
                          {directSpeakForm.category || "Director's Voice"}
                        </span>
                      </nav>

                      {/* Badge */}
                      <div className="admin-ds-bs-badge">
                        <span className="admin-ds-bs-dot" />
                        <span>{directSpeakForm.category?.toUpperCase() || "DIRECTOR'S VOICE"}</span>
                      </div>

                      {/* Headline */}
                      <h1 className="admin-ds-bs-title">
                        {directSpeakForm.title || 'Chance Encounter That Changed My Life'}
                      </h1>

                      {/* Lede Summary */}
                      {directSpeakForm.excerpt && (
                        <p className="admin-ds-bs-lede">
                          {directSpeakForm.excerpt}
                        </p>
                      )}

                      {/* Byline */}
                      <div className="admin-ds-bs-byline">
                        <span className="admin-ds-bs-author">
                          {directSpeakForm.attribution ? `By ${directSpeakForm.attribution}` : 'By SWAYAMKRUSHI ARCHIVES'}
                        </span>
                        <span>Published in Swayamkrushi Archives</span>
                      </div>

                      {/* Hero Image / Video */}
                      {directSpeakForm.hasThumbnail !== false && (
                        <figure className="admin-ds-bs-hero-fig">
                          {directSpeakForm.mediaType === 'video' || directSpeakForm.videoUrl ? (
                            <div style={{ position: 'relative', width: '100%', background: '#0d0709', borderRadius: '4px', overflow: 'hidden' }}>
                              <video
                                src={getDeliveryVideoUrl(directSpeakForm.videoUrl)}
                                poster={directSpeakForm.imageUrl}
                                controls
                                style={{ width: '100%', maxHeight: '420px', display: 'block', margin: '0 auto' }}
                              />
                            </div>
                          ) : (
                            <img
                              src={directSpeakForm.imageUrl || defaultCircleCenter}
                              alt={directSpeakForm.imageAlt || directSpeakForm.title}
                              className="admin-ds-bs-hero-img"
                            />
                          )}
                          <figcaption className="admin-ds-bs-caption">
                            Archival spotlight: {directSpeakForm.title || "Director's Voice"} — Swayamkrushi, Secunderabad.
                          </figcaption>
                        </figure>
                      )}

                      {/* Rendered Body */}
                      <div
                        className="admin-ds-bs-body"
                        dangerouslySetInnerHTML={{
                          __html: directSpeakForm.contentHtml || (
                            directSpeakForm.paragraphs && directSpeakForm.paragraphs.length
                              ? directSpeakForm.paragraphs.map((p) => `<p>${p}</p>`).join('')
                              : `<p>${directSpeakForm.excerpt || 'Article text will appear here...'}</p>`
                          )
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Sticky Save Bar */}
              <div className="admin-ds-bottom-bar">
                <span style={{ fontSize: '13px', color: '#666' }}>
                  Changes saved here will immediately update the live <strong>{directSpeakForm.title}</strong> page on the public website.
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary"
                    onClick={() => {
                      const match = articles.find((a) => (a.id || a._id) === directSpeakSelectedId)
                      if (match) handleSelectDirectSpeakArticle(match)
                    }}
                  >
                    Discard Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveDirectSpeak}
                    disabled={savingDirectSpeak}
                    className="admin-btn admin-btn-primary"
                    style={{ fontWeight: 700 }}
                  >
                    {savingDirectSpeak ? <RefreshCw size={14} className="spin" /> : <Check size={14} />}
                    <span>{savingDirectSpeak ? 'Saving...' : 'Save & Publish Changes'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: INSIDERS VIDEO STORIES & TESTIMONIALS */}
          {activeTab === 'insiders' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Insiders' Views & Testimonials</h1>
                  <p className="admin-section-desc">
                    Manage speaker video stories, testimonials, custom thumbnails, quotes, and timestamps displayed on the Insiders Wall.
                  </p>
                </div>
                <button onClick={openNewInsiderModal} className="admin-btn admin-btn-primary">
                  <Plus size={16} />
                  <span>Add New Story</span>
                </button>
              </div>

              {/* Quick Metrics Bar */}
              {(() => {
                const totalCount = insiders.length
                const activeCount = insiders.filter((i) => i.active !== false).length
                const draftCount = totalCount - activeCount
                const videoCount = insiders.filter((i) => !!i.videoUrl).length

                return (
                  <div className="admin-metrics-strip">
                    <div className="admin-metric-card">
                      <div className="admin-metric-icon" style={{ background: '#fae8ff', color: '#9333ea' }}>
                        <Video size={20} />
                      </div>
                      <div>
                        <div className="admin-metric-val">{totalCount}</div>
                        <div className="admin-metric-lbl">Total Stories</div>
                      </div>
                    </div>
                    <div className="admin-metric-card">
                      <div className="admin-metric-icon" style={{ background: '#e6f4ea', color: '#137333' }}>
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <div className="admin-metric-val">{activeCount}</div>
                        <div className="admin-metric-lbl">Live on Wall</div>
                      </div>
                    </div>
                    <div className="admin-metric-card">
                      <div className="admin-metric-icon" style={{ background: '#fef7e0', color: '#b06000' }}>
                        <Clock size={20} />
                      </div>
                      <div>
                        <div className="admin-metric-val">{draftCount}</div>
                        <div className="admin-metric-lbl">Drafts / Hidden</div>
                      </div>
                    </div>
                    <div className="admin-metric-card">
                      <div className="admin-metric-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                        <Play size={20} />
                      </div>
                      <div>
                        <div className="admin-metric-val">{videoCount}</div>
                        <div className="admin-metric-lbl">Cloudinary Videos</div>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* Filter Bar & Search */}
              <div className="admin-filter-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '22px' }}>
                <div className="admin-filter-tabs">
                  {[
                    { id: 'all', label: 'All Stories', count: insiders.length },
                    { id: 'Educators & Staff', label: 'Educators & Staff', count: insiders.filter(i => i.category === 'Educators & Staff').length },
                    { id: 'Therapists', label: 'Therapists', count: insiders.filter(i => i.category === 'Therapists').length },
                    { id: 'Alumni & Trainees', label: 'Alumni & Trainees', count: insiders.filter(i => i.category === 'Alumni & Trainees').length },
                    { id: 'Parents & Families', label: 'Parents & Families', count: insiders.filter(i => i.category === 'Parents & Families').length }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      className={`admin-filter-tab ${insiderCategoryFilter === tab.id ? 'active' : ''}`}
                      onClick={() => setInsiderCategoryFilter(tab.id)}
                    >
                      <span>{tab.label}</span>
                      <span style={{ fontSize: '11px', opacity: 0.85, fontWeight: 700 }}>({tab.count})</span>
                    </button>
                  ))}
                </div>

                <div className="admin-search-box" style={{ maxWidth: '280px' }}>
                  <Search size={15} className="admin-search-icon" />
                  <input
                    type="text"
                    placeholder="Search name, role, quote..."
                    value={insiderSearch}
                    onChange={(e) => setInsiderSearch(e.target.value)}
                    className="admin-search-input"
                  />
                  {insiderSearch && (
                    <button
                      type="button"
                      onClick={() => setInsiderSearch('')}
                      style={{ position: 'absolute', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#999' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Insiders Video Cards Grid */}
              {(() => {
                const filtered = insiders.filter((item) => {
                  const matchCat = insiderCategoryFilter === 'all' || item.category === insiderCategoryFilter
                  const q = insiderSearch.toLowerCase()
                  const matchSearch = !q ||
                    (item.name && item.name.toLowerCase().includes(q)) ||
                    (item.role && item.role.toLowerCase().includes(q)) ||
                    (item.tag && item.tag.toLowerCase().includes(q)) ||
                    (item.quote && item.quote.toLowerCase().includes(q))
                  return matchCat && matchSearch
                })

                if (filtered.length === 0) {
                  return (
                    <div className="admin-empty-state">
                      <Video size={48} color="#6e1e38" style={{ marginBottom: '14px', opacity: 0.6 }} />
                      <h3 style={{ fontSize: '18px', color: '#2d161e', margin: '0 0 6px' }}>No Video Stories Found</h3>
                      <p style={{ color: '#665c54', fontSize: '14px', maxWidth: '420px', margin: '0 auto 16px' }}>
                        {insiderSearch
                          ? `No stories matched "${insiderSearch}". Try clearing your search keyword.`
                          : `No stories in "${insiderCategoryFilter}". Click "Add New Story" to create one.`}
                      </p>
                      {insiderSearch ? (
                        <button onClick={() => setInsiderSearch('')} className="admin-btn admin-btn-secondary">
                          Clear Search
                        </button>
                      ) : (
                        <button onClick={openNewInsiderModal} className="admin-btn admin-btn-primary">
                          <Plus size={15} />
                          <span>Add First Story</span>
                        </button>
                      )}
                    </div>
                  )
                }

                const getCatClass = (cat) => {
                  if (!cat) return 'category-educators'
                  if (cat.includes('Therapist')) return 'category-therapists'
                  if (cat.includes('Alumni')) return 'category-alumni'
                  if (cat.includes('Parent')) return 'category-parents'
                  return 'category-educators'
                }

                return (
                  <div className="admin-insiders-grid">
                    {filtered.map((item) => (
                      <div key={item.id || item._id} className="admin-insider-card">
                        {/* Card Header with Category & Live/Draft Toggle */}
                        <div className="admin-insider-card-header">
                          <span className={`admin-category-pill ${getCatClass(item.category)}`}>
                            {item.category || 'Staff'}
                          </span>

                          <button
                            onClick={() => handleToggleInsiderActive(item)}
                            className={`admin-insider-status-badge ${item.active !== false ? 'status-live' : 'status-draft'}`}
                            title={item.active !== false ? 'Click to make Draft' : 'Click to Publish Live'}
                          >
                            {item.active !== false ? (
                              <>
                                <CheckCircle2 size={12} />
                                <span>Live on Wall</span>
                              </>
                            ) : (
                              <>
                                <Clock size={12} />
                                <span>Draft (Hidden)</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Media Stage (16:9 Thumbnail + Play Button + Badges) */}
                        <div className="admin-insider-card-media">
                          {item.thumbnail ? (
                            <img src={item.thumbnail} alt={item.name} loading="lazy" />
                          ) : (
                            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle, #3d1b27 0%, #1c0a12 100%)', color: '#f7f5f0', gap: '6px' }}>
                              <Video size={36} opacity={0.6} />
                              <span style={{ fontSize: '11px', opacity: 0.6, letterSpacing: '0.5px' }}>NO THUMBNAIL</span>
                            </div>
                          )}

                          {item.orgBadge && (
                            <span className="admin-insider-media-badge">{item.orgBadge}</span>
                          )}
                          <span className="admin-insider-duration-badge">
                            <Clock size={11} /> {item.duration || '2:30'}
                          </span>

                          <button
                            type="button"
                            className="admin-insider-play-overlay"
                            onClick={() => setPreviewingVideo(item)}
                            title="Watch Video Story Preview"
                          >
                            <Play size={20} fill="currentColor" />
                          </button>
                        </div>

                        {/* Content Body */}
                        <div className="admin-insider-card-body">
                          {item.tag && (
                            <span className="admin-insider-card-tag">{item.tag}</span>
                          )}
                          <h3 className="admin-insider-card-title">{item.name}</h3>
                          <p className="admin-insider-card-role">{item.role}</p>

                          {item.quote && (
                            <blockquote className="admin-insider-card-quote">
                              “{item.quote}”
                            </blockquote>
                          )}

                          {/* Footer Info & Actions */}
                          <div className="admin-insider-card-footer">
                            <div>
                              {item.videoUrl ? (
                                <span className="admin-video-has-file-badge">
                                  <CheckCircle2 size={12} /> Video Attached
                                </span>
                              ) : (
                                <span className="admin-video-no-file-badge">
                                  <AlertCircle size={12} /> Text / Audio Story
                                </span>
                              )}
                            </div>

                            <div className="admin-btn-group">
                              <button
                                onClick={() => openEditInsiderModal(item)}
                                className="admin-btn-edit-prominent"
                                title="Edit this video story"
                              >
                                <Edit3 size={13} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteInsider(item.id || item._id, item.name)}
                                className="admin-btn-action admin-btn-delete"
                                title="Delete Story"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              })()}
            </div>
          )}

          {/* TAB 3: ACCOLADES & AWARDS MANAGER */}
          {activeTab === 'accolades' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Accolades & Milestones</h1>
                  <p className="admin-section-desc">
                    Manage presidential honors, state recognition, awards, and historical milestones.
                  </p>
                </div>
                <button onClick={openNewAccoladeModal} className="admin-btn admin-btn-primary">
                  <Plus size={15} />
                  <span>Add New Accolade</span>
                </button>
              </div>

              {/* Featured Accolade Spotlight */}
              {accolades.featured && (
                <div className="admin-spotlight-card">
                  <div className="admin-spotlight-badge">
                    <Star size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    CURRENT FEATURED PINNACLE AWARD
                  </div>
                  <div className="admin-spotlight-content">
                    {accolades.featured.imageUrl && (
                      <img
                        src={accolades.featured.imageUrl}
                        alt=""
                        className="admin-spotlight-img"
                      />
                    )}
                    <div className="admin-spotlight-details">
                      <h3>
                        {accolades.featured.year} — {accolades.featured.title}
                      </h3>
                      <p><strong>Presented by:</strong> {accolades.featured.presentedBy || accolades.featured.presenter}</p>
                      <p>{accolades.featured.shortDesc}</p>
                      <div className="admin-btn-group" style={{ marginTop: '10px' }}>
                        <button
                          onClick={() => openEditAccoladeModal(accolades.featured)}
                          className="admin-btn admin-btn-secondary"
                        >
                          <Edit3 size={14} />
                          <span>Edit Featured Accolade</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Accolades Timeline List */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Thumb</th>
                      <th>Year</th>
                      <th>Title & Summary</th>
                      <th>Presented By / Presenter</th>
                      <th>Badge</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accolades.timeline.map((acc) => (
                      <tr key={acc.id}>
                        <td>
                          {acc.imageUrl ? (
                            <img src={acc.imageUrl} alt="" className="admin-table-thumb" />
                          ) : (
                            <div className="admin-table-thumb-placeholder">
                              <Award size={18} color="#8c8278" />
                            </div>
                          )}
                        </td>
                        <td><strong>{acc.year}</strong></td>
                        <td>
                          <strong className="admin-item-title">{acc.title}</strong>
                          <p className="admin-item-snippet">{acc.shortDesc}</p>
                        </td>
                        <td>{acc.presentedBy || acc.presenter || '—'}</td>
                        <td>{acc.badge ? <span className="admin-tag">{acc.badge}</span> : '—'}</td>
                        <td>
                          <div className="admin-btn-group">
                            <button
                              onClick={() => openEditAccoladeModal(acc)}
                              className="admin-btn-action admin-btn-edit"
                            >
                              <Edit3 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteAccolade(acc.id, acc.title)}
                              className="admin-btn-action admin-btn-delete"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: CERTIFICATES & MEDIA GALLERY */}
          {activeTab === 'certificates' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Certificates & Media Gallery</h1>
                  <p className="admin-section-desc">
                    Manage official 80G, 12A, Societies Registration certificates and photo gallery records on Cloudinary.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCertificateForm({ title: '', caption: '', year: '', imageUrl: '', order: certificates.length + 1 })
                    setShowCertModal(true)
                  }}
                  className="admin-btn admin-btn-primary"
                >
                  <Upload size={15} />
                  <span>Upload Certificate / Image</span>
                </button>
              </div>

              <div className="admin-media-grid">
                {certificates.map((cert) => (
                  <div key={cert._id || cert.id} className="admin-media-card">
                    <div className="admin-media-thumb-wrap">
                      <img src={cert.imageUrl} alt={cert.title} className="admin-media-img" />
                    </div>
                    <div className="admin-media-info">
                      <h4 className="admin-media-title">{cert.title}</h4>
                      {cert.year && <span className="admin-tag">{cert.year}</span>}
                      {cert.caption && <p className="admin-media-caption">{cert.caption}</p>}
                    </div>
                    <div className="admin-media-actions">
                      <button
                        onClick={() => handleDeleteCert(cert._id || cert.id, cert.title)}
                        className="admin-btn-action admin-btn-delete"
                      >
                        <Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Event Gallery</h1>
                  <p className="admin-section-desc">
                    Add an event title, then upload photos and videos. Use Edit to add files or remove them one at a time.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingEvent(null)
                    setEventImageForm(blankEventForm(eventImages.length + 1))
                    setShowEventModal(true)
                  }}
                  className="admin-btn admin-btn-primary"
                >
                  <Plus size={15} />
                  <span>Add Event</span>
                </button>
              </div>

              {eventImages.length === 0 ? (
                <div className="admin-empty-state">
                  <Images size={40} color="#8c8278" style={{ marginBottom: '12px' }} />
                  <h3>No Events Yet</h3>
                  <p>Create an event with a title, then upload any number of photos and videos under it.</p>
                </div>
              ) : (
                <div className="admin-event-list">
                  {eventImages.map((item) => {
                    const media = getEventMedia(item)
                    const isJustMoved = justMovedEventId && (item._id === justMovedEventId || item.id === justMovedEventId)
                    return (
                      <div
                        key={item._id || item.id}
                        className="admin-event-album"
                        style={isJustMoved ? { outline: '3px solid #b91c1c', outlineOffset: '2px' } : undefined}
                      >
                        <div className="admin-event-album-head">
                          <div>
                            <h4 className="admin-media-title">{item.title || 'Untitled event'}</h4>
                            {isJustMoved && <span className="admin-tag">Just moved from announcements — at the top</span>}
                            {item.caption && (
                              <p style={{ fontSize: '13px', color: '#555', fontStyle: 'italic', margin: '3px 0 6px' }}>
                                {item.caption}
                              </p>
                            )}
                            <p className="admin-media-caption">
                              {media.length} {media.length === 1 ? 'file' : 'files'}
                            </p>
                          </div>
                          <div className="admin-media-actions" style={{ padding: 0 }}>
                            <button
                              onClick={() => openEditEventModal(item)}
                              className="admin-btn-action admin-btn-edit"
                            >
                              <Edit3 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteEventImage(item._id || item.id, item.title)}
                              className="admin-btn-action admin-btn-delete"
                            >
                              <Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                              Delete
                            </button>
                          </div>
                        </div>
                        <div className="admin-event-thumbs">
                          {media.map((file, idx) => {
                            const isVideo = file.mediaType === 'video' || isVideoUrl(file.url)
                            const thumb = file.videoThumbnailUrl || getVideoThumbnailUrl(file.url) || file.url
                            return (
                              <div key={file._id || file.url || idx} className="admin-event-thumb">
                                {isVideo ? (
                                  <>
                                    <img src={thumb} alt="" />
                                    <span className="admin-media-play-badge">▶</span>
                                  </>
                                ) : (
                                  <img src={file.url} alt="" />
                                )}
                                <button
                                  type="button"
                                  className="admin-img-remove-btn-corner"
                                  onClick={() => handleDeleteEventMediaItem(item, idx)}
                                  title="Remove this file"
                                  aria-label="Remove this file"
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Announcements</h1>
                  <p className="admin-section-desc">
                    Add a title, description and images. While an announcement is active, the homepage oval and mobile banner link to it. Use Move to events to send only the title and images to the Event Gallery.
                  </p>
                </div>
                <button
                  onClick={openNewAnnouncementModal}
                  className="admin-btn admin-btn-primary"
                >
                  <Plus size={15} />
                  <span>Add Announcement</span>
                </button>
              </div>

              {announcements.length === 0 ? (
                <div className="admin-empty-state">
                  <Radio size={40} color="#8c8278" style={{ marginBottom: '12px' }} />
                  <h3>No Announcements Yet</h3>
                  <p>Create an announcement with a title, description and images. It will appear from the homepage banner and oval.</p>
                </div>
              ) : (
                <div className="admin-event-list">
                  {announcements.map((item) => {
                    const isMoved = item.status === 'moved'
                    const images = Array.isArray(item.images) ? item.images : []
                    return (
                      <div key={item._id || item.id} className="admin-event-album">
                        <div className="admin-event-album-head">
                          <div>
                            <h4 className="admin-media-title">{item.title || 'Untitled announcement'}</h4>
                            <span className="admin-tag">{isMoved ? 'Moved to events' : 'Active — linked from banner & oval'}</span>
                            {item.description && (
                              <p style={{ fontSize: '13px', color: '#555', margin: '6px 0' }}>
                                {item.description}
                              </p>
                            )}
                            <p className="admin-media-caption">
                              {images.length} {images.length === 1 ? 'image' : 'images'}
                            </p>
                          </div>
                          <div className="admin-media-actions" style={{ padding: 0 }}>
                            {!isMoved && (
                              <>
                                <button
                                  onClick={() => openEditAnnouncementModal(item)}
                                  className="admin-btn-action admin-btn-edit"
                                >
                                  <Edit3 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleMoveAnnouncementToEvents(item)}
                                  className="admin-btn-action admin-btn-edit"
                                >
                                  <Images size={13} style={{ display: 'inline', marginRight: '4px' }} />
                                  Move to events
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => handleDeleteAnnouncement(item._id || item.id, item.title)}
                              className="admin-btn-action admin-btn-delete"
                            >
                              <Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                              Delete
                            </button>
                          </div>
                        </div>
                        {images.length > 0 && (
                          <div className="admin-event-thumbs">
                            {images.map((src, idx) => (
                              <div key={src || idx} className="admin-event-thumb">
                                <img src={src} alt="" />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: FAQS MANAGER */}
          {activeTab === 'faqs' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Frequently Asked Questions (FAQ)</h1>
                  <p className="admin-section-desc">
                    Add, edit, or remove public FAQ items for visitors, families, and donors.
                  </p>
                </div>
                <button onClick={openNewFaqModal} className="admin-btn admin-btn-primary">
                  <Plus size={15} />
                  <span>Add New FAQ</span>
                </button>
              </div>

              <div className="admin-faq-list">
                {faqs.map((faq, index) => (
                  <div key={faq._id || index} className="admin-faq-item">
                    <div className="admin-faq-header">
                      <h3>
                        <span className="admin-faq-number">Q{index + 1}.</span> {faq.question}
                      </h3>
                      <div className="admin-btn-group">
                        <button
                          onClick={() => openEditFaqModal(faq)}
                          className="admin-btn-action admin-btn-edit"
                        >
                          <Edit3 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFaq(faq._id)}
                          className="admin-btn-action admin-btn-delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="admin-faq-body">
                      <p>{faq.answer}</p>
                      {faq.category && <span className="admin-tag">{faq.category}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: INQUIRIES & MESSAGES INBOX */}
          {activeTab === 'inquiries' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Messages & Contact Inquiries</h1>
                  <p className="admin-section-desc">
                    Submissions received from the public Contact and Volunteer forms.
                  </p>
                </div>
                <button onClick={loadInitialData} className="admin-btn admin-btn-secondary">
                  <RefreshCw size={14} />
                  <span>Refresh Inbox</span>
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="admin-empty-state">
                  <Mail size={40} color="#8c8278" style={{ marginBottom: '12px' }} />
                  <h3>No Inquiries Yet</h3>
                  <p>Messages submitted through the website contact forms will appear here.</p>
                </div>
              ) : (
                <div className="admin-inquiries-list">
                  {inquiries.map((inq) => (
                    <div
                      key={inq._id}
                      className={`admin-inquiry-card ${inq.status === 'read' ? 'is-read' : 'is-unread'}`}
                    >
                      <div className="admin-inquiry-top">
                        <div className="admin-inquiry-sender">
                          <strong>{inq.name}</strong>
                          <span className="admin-inquiry-meta">
                            <Mail size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                            <a href={`mailto:${inq.email}`}>{inq.email}</a>
                            {inq.phone && (
                              <>
                                {' · '}
                                <Phone size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                                {inq.phone}
                              </>
                            )}
                          </span>
                        </div>
                        <div className="admin-inquiry-time">
                          <span className="admin-tag">{inq.type || 'General'}</span>
                          <span className="admin-date-text">
                            <Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="admin-inquiry-message">
                        <p>{inq.message}</p>
                      </div>

                      <div className="admin-inquiry-footer">
                        <button
                          onClick={() => handleToggleInquiryStatus(inq._id, inq.status)}
                          className="admin-btn admin-btn-secondary admin-btn-sm"
                        >
                          <Check size={14} />
                          <span>{inq.status === 'read' ? 'Mark as Unread' : 'Mark as Read'}</span>
                        </button>
                        <a
                          href={`mailto:${inq.email}?subject=Re: Swayamkrushi NGO Inquiry`}
                          className="admin-btn admin-btn-primary admin-btn-sm"
                        >
                          <Send size={13} />
                          <span>Reply by Email</span>
                        </a>
                        <button
                          onClick={() => handleDeleteInquiry(inq._id)}
                          className="admin-btn-action admin-btn-delete"
                          title="Delete message"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: WEBSITE CMS & SETTINGS */}
          {activeTab === 'settings' && (
            <div className="admin-tab-content">
              <div className="admin-content-header">
                <div>
                  <h1 className="admin-section-title">Website CMS & Global Settings</h1>
                  <p className="admin-section-desc">
                    Configure phone numbers, contact email, physical address, founder quotes, and bank donation details.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveSettings} className="admin-settings-form">
                <div className="admin-form-section">
                  <h2 className="admin-subsection-title">
                    <Building size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: '-3px' }} />
                    1. Organization & Contact Info
                  </h2>
                  <div className="admin-grid-2">
                    <div className="admin-form-group">
                      <label>Organization Name</label>
                      <input
                        type="text"
                        value={settings.orgName || ''}
                        onChange={(e) => setSettings({ ...settings, orgName: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Primary Email (used for SMTP & contact)</label>
                      <input
                        type="email"
                        value={settings.email || ''}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="admin-input"
                        placeholder="swayamkrushimk@gmail.com"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Primary Phone Number (B.Ed/course related inquiries)</label>
                      <input
                        type="text"
                        value={settings.phone1 || ''}
                        onChange={(e) => setSettings({ ...settings, phone1: e.target.value })}
                        className="admin-input"
                        placeholder="9100106454"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Secondary Phone Number (For general inquiries)</label>
                      <input
                        type="text"
                        value={settings.phone2 || ''}
                        onChange={(e) => setSettings({ ...settings, phone2: e.target.value })}
                        className="admin-input"
                        placeholder="9493155401"
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Physical Address</label>
                    <textarea
                      rows={2}
                      value={settings.address || ''}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      className="admin-textarea"
                      placeholder="Survey No.687, 688, Jawaharnagar Village..."
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Legal Registration Subtitle</label>
                    <input
                      type="text"
                      value={settings.regNo || ''}
                      onChange={(e) => setSettings({ ...settings, regNo: e.target.value })}
                      className="admin-input"
                    />
                  </div>
                </div>

                <div className="admin-form-section">
                  <h2 className="admin-subsection-title">
                    <Sparkles size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: '-3px' }} />
                    2. Taglines & Founder Quotes
                  </h2>
                  <div className="admin-form-group">
                    <label>Website Header Tagline</label>
                    <input
                      type="text"
                      value={settings.tagline || ''}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      className="admin-input"
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Founder Quotation</label>
                    <textarea
                      rows={3}
                      value={settings.founderQuote || ''}
                      onChange={(e) => setSettings({ ...settings, founderQuote: e.target.value })}
                      className="admin-textarea"
                    />
                  </div>
                </div>

                <div className="admin-form-section">
                  <h2 className="admin-subsection-title">
                    <CreditCard size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: '-3px' }} />
                    3. Bank Donation & Financial Info
                  </h2>
                  <div className="admin-grid-2">
                    <div className="admin-form-group">
                      <label>Bank Name</label>
                      <input
                        type="text"
                        value={settings.bankName || ''}
                        onChange={(e) => setSettings({ ...settings, bankName: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Account Number</label>
                      <input
                        type="text"
                        value={settings.accountNumber || ''}
                        onChange={(e) => setSettings({ ...settings, accountNumber: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>IFSC Code</label>
                      <input
                        type="text"
                        value={settings.ifscCode || ''}
                        onChange={(e) => setSettings({ ...settings, ifscCode: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>UPI ID</label>
                      <input
                        type="text"
                        value={settings.upiId || ''}
                        onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="admin-form-section">
                  <h2 className="admin-subsection-title">
                    <FileImage size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: '-3px' }} />
                    4. Hero Circles & Visual Brand Assets (Public Website Top Section)
                  </h2>
                  <p style={{ fontSize: '13.5px', color: '#555', margin: '0 0 20px 0' }}>
                    Preview the live circular crop and upload new photos, adjust vertical face alignment, or paste direct image URLs for the interconnected hero circles and top-right badge.
                  </p>

                  <div className="admin-grid-3">
                    {/* 1. Left Circle (Excluded) */}
                    <div className="admin-circle-crop-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 800, fontSize: '12px', color: '#6e1e38', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          1. Left Circle (Excluded)
                        </span>
                        <span className={`admin-crop-badge ${settings.circleLeftImage ? 'admin-crop-badge-custom' : 'admin-crop-badge-default'}`}>
                          {settings.circleLeftImage ? '● Custom Image' : '● Default Photo'}
                        </span>
                      </div>

                      {/* Interactive Circular Crop Live Preview */}
                      <div
                        className="admin-circle-crop-box-wrapper"
                        onClick={() => handleOpenCropModal(
                          settings.circleLeftImage || defaultCircleLeft,
                          'circleLeftImage',
                          setSettings,
                          'Crop Left Circle Photo (Excluded)',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        title="Click to open interactive circle cropper"
                      >
                        <div className="admin-circle-crop-box">
                          <img
                            src={settings.circleLeftImage || defaultCircleLeft}
                            alt="Left Circle Live Preview"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: settings.circleLeftPos || 'center 50%',
                              filter: 'grayscale(1) brightness(.92) contrast(1.05)'
                            }}
                            onError={(e) => { e.target.src = defaultCircleLeft }}
                          />
                        </div>
                        <div className="admin-circle-crop-overlay">
                          <Crop size={22} color="#e5a93c" />
                          <span>Crop Circle</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCropModal(
                          settings.circleLeftImage || defaultCircleLeft,
                          'circleLeftImage',
                          setSettings,
                          'Crop Left Circle Photo (Excluded)',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        className="admin-circle-crop-trigger-btn"
                      >
                        <Crop size={14} />
                        <span>Interactive Circle Cropper</span>
                      </button>

                      <div style={{ width: '100%', textAlign: 'left', marginTop: '6px' }}>
                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Crop Focus / Alignment
                        </label>
                        <select
                          value={settings.circleLeftPos || 'center 50%'}
                          onChange={(e) => setSettings({ ...settings, circleLeftPos: e.target.value })}
                          className="admin-select"
                          style={{ fontSize: '12.5px', marginBottom: '10px' }}
                        >
                          <option value="center 30%">Top / Upper (30%)</option>
                          <option value="center 40%">Upper-Middle (40%)</option>
                          <option value="center 50%">Center (50%)</option>
                          <option value="center 60%">Lower-Middle (60%)</option>
                          <option value="center 70%">Bottom (70%)</option>
                        </select>

                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Upload & Crop New Photo
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelectForCrop(
                            e,
                            setSettings,
                            'circleLeftImage',
                            'Crop Left Circle Photo (Excluded)',
                            'Position and zoom the image inside the circular viewport.'
                          )}
                          className="admin-file-input"
                          disabled={uploadingImage}
                        />
                        <input
                          type="text"
                          placeholder="Or paste direct image URL..."
                          value={settings.circleLeftImage || ''}
                          onChange={(e) => setSettings({ ...settings, circleLeftImage: e.target.value })}
                          className="admin-input"
                          style={{ marginTop: '8px', fontSize: '12px' }}
                        />
                      </div>

                      {settings.circleLeftImage && (
                        <button
                          type="button"
                          onClick={() => setSettings({ ...settings, circleLeftImage: '' })}
                          className="admin-btn-remove-img"
                          style={{ marginTop: '10px', width: '100%', textAlign: 'center' }}
                        >
                          Reset to Default Image
                        </button>
                      )}
                    </div>

                    {/* 2. Center Facilitator Circle (Founder) */}
                    <div className="admin-circle-crop-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 800, fontSize: '12px', color: '#6e1e38', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          2. Center Facilitator
                        </span>
                        <span className={`admin-crop-badge ${settings.circleCenterImage ? 'admin-crop-badge-custom' : 'admin-crop-badge-default'}`}>
                          {settings.circleCenterImage ? '● Custom Image' : '● Default Photo'}
                        </span>
                      </div>

                      {/* Interactive Circular Crop Live Preview */}
                      <div
                        className="admin-circle-crop-box-wrapper"
                        onClick={() => handleOpenCropModal(
                          settings.circleCenterImage || defaultCircleCenter,
                          'circleCenterImage',
                          setSettings,
                          'Crop Facilitator Center Circle Photo',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        title="Click to open interactive circle cropper"
                      >
                        <div className="admin-circle-crop-box center-facilitator">
                          <img
                            src={settings.circleCenterImage || defaultCircleCenter}
                            alt="Center Circle Live Preview"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: settings.circleCenterPos || 'center 50%'
                            }}
                            onError={(e) => { e.target.src = defaultCircleCenter }}
                          />
                        </div>
                        <div className="admin-circle-crop-overlay">
                          <Crop size={22} color="#e5a93c" />
                          <span>Crop Circle</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCropModal(
                          settings.circleCenterImage || defaultCircleCenter,
                          'circleCenterImage',
                          setSettings,
                          'Crop Facilitator Center Circle Photo',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        className="admin-circle-crop-trigger-btn"
                      >
                        <Crop size={14} />
                        <span>Interactive Circle Cropper</span>
                      </button>

                      <div style={{ width: '100%', textAlign: 'left', marginTop: '6px' }}>
                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Crop Focus / Alignment
                        </label>
                        <select
                          value={settings.circleCenterPos || 'center 50%'}
                          onChange={(e) => setSettings({ ...settings, circleCenterPos: e.target.value })}
                          className="admin-select"
                          style={{ fontSize: '12.5px', marginBottom: '10px' }}
                        >
                          <option value="center 30%">Top / Upper (30%)</option>
                          <option value="center 40%">Upper-Middle (40%)</option>
                          <option value="center 50%">Center (50%)</option>
                          <option value="center 60%">Lower-Middle (60%)</option>
                          <option value="center 70%">Bottom (70%)</option>
                        </select>

                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Upload & Crop New Photo
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelectForCrop(
                            e,
                            setSettings,
                            'circleCenterImage',
                            'Crop Facilitator Center Circle Photo',
                            'Position and zoom the image inside the circular viewport.'
                          )}
                          className="admin-file-input"
                          disabled={uploadingImage}
                        />
                        <input
                          type="text"
                          placeholder="Or paste direct image URL..."
                          value={settings.circleCenterImage || ''}
                          onChange={(e) => setSettings({ ...settings, circleCenterImage: e.target.value })}
                          className="admin-input"
                          style={{ marginTop: '8px', fontSize: '12px' }}
                        />
                      </div>

                      {settings.circleCenterImage && (
                        <button
                          type="button"
                          onClick={() => setSettings({ ...settings, circleCenterImage: '' })}
                          className="admin-btn-remove-img"
                          style={{ marginTop: '10px', width: '100%', textAlign: 'center' }}
                        >
                          Reset to Default Image
                        </button>
                      )}
                    </div>

                    {/* 3. Right Circle (Included) */}
                    <div className="admin-circle-crop-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 800, fontSize: '12px', color: '#6e1e38', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                          3. Right Circle (Included)
                        </span>
                        <span className={`admin-crop-badge ${settings.circleRightImage ? 'admin-crop-badge-custom' : 'admin-crop-badge-default'}`}>
                          {settings.circleRightImage ? '● Custom Image' : '● Default Photo'}
                        </span>
                      </div>

                      {/* Interactive Circular Crop Live Preview */}
                      <div
                        className="admin-circle-crop-box-wrapper"
                        onClick={() => handleOpenCropModal(
                          settings.circleRightImage || defaultCircleRight,
                          'circleRightImage',
                          setSettings,
                          'Crop Right Circle Photo (Included)',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        title="Click to open interactive circle cropper"
                      >
                        <div className="admin-circle-crop-box">
                          <img
                            src={settings.circleRightImage || defaultCircleRight}
                            alt="Right Circle Live Preview"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: settings.circleRightPos || 'center 52%'
                            }}
                            onError={(e) => { e.target.src = defaultCircleRight }}
                          />
                        </div>
                        <div className="admin-circle-crop-overlay">
                          <Crop size={22} color="#e5a93c" />
                          <span>Crop Circle</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCropModal(
                          settings.circleRightImage || defaultCircleRight,
                          'circleRightImage',
                          setSettings,
                          'Crop Right Circle Photo (Included)',
                          'Drag, zoom, and rotate the photo into a round circle shape.'
                        )}
                        className="admin-circle-crop-trigger-btn"
                      >
                        <Crop size={14} />
                        <span>Interactive Circle Cropper</span>
                      </button>

                      <div style={{ width: '100%', textAlign: 'left', marginTop: '6px' }}>
                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Crop Focus / Alignment
                        </label>
                        <select
                          value={settings.circleRightPos || 'center 52%'}
                          onChange={(e) => setSettings({ ...settings, circleRightPos: e.target.value })}
                          className="admin-select"
                          style={{ fontSize: '12.5px', marginBottom: '10px' }}
                        >
                          <option value="center 35%">Top / Faces Focus (35%)</option>
                          <option value="center 42%">Upper-Middle (42%)</option>
                          <option value="center 52%">Center 5-Persons (52%)</option>
                          <option value="center 60%">Lower-Middle (60%)</option>
                          <option value="center 70%">Bottom (70%)</option>
                        </select>

                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                          Upload & Crop New Photo
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelectForCrop(
                            e,
                            setSettings,
                            'circleRightImage',
                            'Crop Right Circle Photo (Included)',
                            'Position and zoom the image inside the circular viewport.'
                          )}
                          className="admin-file-input"
                          disabled={uploadingImage}
                        />
                        <input
                          type="text"
                          placeholder="Or paste direct image URL..."
                          value={settings.circleRightImage || ''}
                          onChange={(e) => setSettings({ ...settings, circleRightImage: e.target.value })}
                          className="admin-input"
                          style={{ marginTop: '8px', fontSize: '12px' }}
                        />
                      </div>

                      {settings.circleRightImage && (
                        <button
                          type="button"
                          onClick={() => setSettings({ ...settings, circleRightImage: '' })}
                          className="admin-btn-remove-img"
                          style={{ marginTop: '10px', width: '100%', textAlign: 'center' }}
                        >
                          Reset to Default Image
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 4. Join Us Hero Floating Badge */}
                  <div className="admin-form-group" style={{ background: '#ffffff', border: '1px solid #e0d8cc', borderRadius: '8px', padding: '18px', marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{ fontWeight: 800, fontSize: '12px', color: '#6e1e38', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        Hero "Join Us" Floating Badge (Top-Right of Hero)
                      </span>
                      <span className={`admin-crop-badge ${settings.joinUsBadgeImage ? 'admin-crop-badge-custom' : 'admin-crop-badge-default'}`}>
                        {settings.joinUsBadgeImage ? '● Custom Badge' : '● Default Hand-Drawn Badge'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <div style={{ width: '120px', height: '120px', padding: '10px', border: '2px dashed #6e1e38', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfaf6' }}>
                        <img
                          src={settings.joinUsBadgeImage || defaultJoinUsBadge}
                          alt="Badge Live Preview"
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          onError={(e) => { e.target.src = defaultJoinUsBadge }}
                        />
                      </div>

                      <div style={{ flex: 1, minWidth: '260px' }}>
                        <div className="admin-image-picker-row">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, setSettings, 'joinUsBadgeImage')}
                            className="admin-file-input"
                            disabled={uploadingImage}
                          />
                          <span className="admin-or-divider">OR</span>
                          <input
                            type="text"
                            placeholder="Paste direct Badge Image URL..."
                            value={settings.joinUsBadgeImage || ''}
                            onChange={(e) => setSettings({ ...settings, joinUsBadgeImage: e.target.value })}
                            className="admin-input"
                          />
                        </div>
                        {settings.joinUsBadgeImage && (
                          <button
                            type="button"
                            onClick={() => setSettings({ ...settings, joinUsBadgeImage: '' })}
                            className="admin-btn-remove-img"
                            style={{ marginTop: '10px' }}
                          >
                            Reset to Default Badge
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button type="submit" className="admin-btn admin-btn-primary admin-btn-lg">
                    <Check size={16} />
                    <span>Save CMS Settings</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* ─── MODAL: ARTICLE CREATE / EDIT WITH TIPTAP ────────────────────── */}
      {showArticleModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal admin-modal-lg">
            <div className="admin-modal-header">
              <h2>{editingArticle ? 'Edit Article / Blog Post' : 'Write & Publish New Article'}</h2>
              <button onClick={() => setShowArticleModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveArticle}>
              <div className="admin-form-group">
                <label>Article Title *</label>
                <input
                  type="text"
                  required
                  value={articleForm.title}
                  onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                  placeholder="e.g., A Day in the Life at Swayamkrushi"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ margin: 0 }}>Excerpt / Short Summary *</label>
                  <span style={{ fontSize: '12px', color: '#6e1e38', background: '#fbf4f6', border: '1px solid #f2d2dc', padding: '2px 9px', borderRadius: '12px', fontWeight: 600 }}>
                    {(articleForm.excerpt || '').length} characters &bull; {(articleForm.excerpt?.trim() ? articleForm.excerpt.trim().split(/\s+/).filter(Boolean).length : 0)} words added
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  value={articleForm.excerpt}
                  onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                  placeholder="Enter your summary or lead excerpt text for frontpage & sidebar cards..."
                  className="admin-textarea"
                  style={{ minHeight: '95px', resize: 'vertical', lineHeight: '1.5', fontSize: '13.5px' }}
                />
                <div style={{ marginTop: '6px', padding: '8px 12px', background: '#fdfbfa', border: '1px dashed #d5c8be', borderRadius: '4px', fontSize: '12px', color: '#554b43' }}>
                  <span style={{ fontWeight: 700, color: '#6e1e38', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '0.5px' }}>
                    Live Card Teaser:
                  </span>{' '}
                  {articleForm.excerpt?.trim() ? (
                    <span>
                      "{articleForm.excerpt.trim()}{articleForm.excerpt.trim().endsWith('...') || articleForm.excerpt.trim().endsWith('…') ? '' : '...'}"
                    </span>
                  ) : (
                    <span style={{ color: '#999', fontStyle: 'italic' }}>
                      Type your excerpt above to see live preview with trailing ...
                    </span>
                  )}
                </div>
              </div>

              <div className="admin-grid-3">
                <div className="admin-form-group">
                  <label>Section Placement</label>
                  <select
                    value={articleForm.section}
                    onChange={(e) => setArticleForm({ ...articleForm, section: e.target.value })}
                    className="admin-select"
                  >
                    <option value="main">Main / Center Column</option>
                    <option value="left">Left Column (The Compass)</option>
                    <option value="right">Right Column (The Chronicle)</option>
                    <option value="feature">Featured Highlight</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={articleForm.category}
                    onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                    placeholder="Stories & Milestones"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Attribution / Byline</label>
                  <input
                    type="text"
                    value={articleForm.attribution}
                    onChange={(e) => setArticleForm({ ...articleForm, attribution: e.target.value })}
                    placeholder="Swayamkrushi Archives"
                    className="admin-input"
                  />
                </div>
              </div>

              {/* Media Display Mode & Featured Media (Photo or Video) */}
              <div className="admin-form-group">
                <div className="admin-thumb-toggle-header">
                  <label className="admin-thumb-toggle-label">
                    Featured Media / Thumbnail Mode
                  </label>
                  <div className="admin-thumb-toggle-switch">
                    <button
                      type="button"
                      className={`admin-toggle-pill ${articleForm.hasThumbnail !== false && articleForm.featuredMediaType !== 'video' && articleForm.mediaType !== 'video' && articleForm.featuredMediaType !== 'text' ? 'active-yes' : ''}`}
                      onClick={() => setArticleForm((prev) => ({ ...prev, hasThumbnail: true, featuredMediaType: 'image', mediaType: 'image' }))}
                    >
                      <FileImage size={13} /> Photo Image
                    </button>
                    <button
                      type="button"
                      className={`admin-toggle-pill ${articleForm.hasThumbnail !== false && (articleForm.featuredMediaType === 'video' || articleForm.mediaType === 'video') ? 'active-yes' : ''}`}
                      onClick={() => setArticleForm((prev) => ({ ...prev, hasThumbnail: true, featuredMediaType: 'video', mediaType: 'video' }))}
                    >
                      <Video size={13} /> Video Clip / Story
                    </button>
                    <button
                      type="button"
                      className={`admin-toggle-pill ${articleForm.hasThumbnail === false || articleForm.featuredMediaType === 'text' || articleForm.mediaType === 'text' ? 'active-no' : ''}`}
                      onClick={() => setArticleForm((prev) => ({ ...prev, hasThumbnail: false, featuredMediaType: 'text', mediaType: 'text' }))}
                    >
                      <X size={13} /> Text Only
                    </button>
                  </div>
                </div>

                {articleForm.hasThumbnail === false || articleForm.featuredMediaType === 'text' || articleForm.mediaType === 'text' ? (
                  <div className="admin-no-thumb-banner">
                    <AlertCircle size={16} className="admin-no-thumb-icon" />
                    <div>
                      <strong>Text-Only Card Format Active</strong>
                      <p>This article will display directly on the website without a thumbnail photo or video, featuring the headline, lede excerpt, attribution, and &ldquo;READ MORE&rdquo; link.</p>
                    </div>
                  </div>
                ) : articleForm.featuredMediaType === 'video' || articleForm.mediaType === 'video' ? (
                  <div className="admin-thumb-picker-container" style={{ borderLeft: '3px solid #6e1e38' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#3d342f', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '6px' }}>
                      <Video size={14} color="#6e1e38" /> 1. Upload Video File (MP4 / WebM) or Paste URL:
                    </label>
                    <div className="admin-image-picker-row">
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/ogg,video/quicktime"
                        onChange={(e) => handleArticleVideoUpload(e, setArticleForm, 'videoUrl')}
                        className="admin-file-input"
                        disabled={uploadingVideo}
                      />
                      <span className="admin-or-divider">OR</span>
                      <input
                        type="text"
                        placeholder="Paste video URL (e.g. Cloudinary MP4 CDN)"
                        value={articleForm.videoUrl || ''}
                        onChange={(e) => {
                          const val = e.target.value
                          const autoThumb = getVideoThumbnailUrl(val)
                          setArticleForm((prev) => ({
                            ...prev,
                            videoUrl: val,
                            videoThumbnailUrl: autoThumb || prev.videoThumbnailUrl,
                            featuredMediaType: 'video',
                            mediaType: 'video'
                          }))
                        }}
                        className="admin-input"
                      />
                    </div>
                    {uploadingVideo && <p className="admin-uploading-text" style={{ color: '#6e1e38', fontWeight: 600 }}>Uploading video to Cloudinary CDN & generating thumbnail...</p>}

                    {/* Optional Custom Poster / Thumbnail Photo */}
                    <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px dashed #ded7ce' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#3d342f', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                          <FileImage size={14} color="#6e1e38" /> 2. Optional Video Poster / Thumbnail Photo:
                        </label>
                        {articleForm.videoPosterUrl ? (
                          <span style={{ fontSize: '11px', color: '#6e1e38', fontWeight: 700 }}>Custom Poster Active</span>
                        ) : articleForm.videoUrl ? (
                          <span style={{ fontSize: '11px', color: '#2d6a4f' }}>✓ Auto Cloudinary JPG Thumbnail Active</span>
                        ) : null}
                      </div>
                      <div className="admin-image-picker-row">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, setArticleForm, 'videoPosterUrl')}
                          className="admin-file-input"
                          disabled={uploadingImage}
                        />
                        <span className="admin-or-divider">OR</span>
                        <input
                          type="text"
                          placeholder="Paste custom poster image URL"
                          value={articleForm.videoPosterUrl || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, videoPosterUrl: e.target.value })}
                          className="admin-input"
                        />
                      </div>
                      {uploadingImage && <p className="admin-uploading-text">Uploading poster photo to Cloudinary...</p>}
                    </div>

                    {/* Live Video & Poster Preview */}
                    {(articleForm.videoUrl || articleForm.videoPosterUrl || articleForm.videoThumbnailUrl || articleForm.imageUrl) && (
                      <div className="admin-img-preview-box" style={{ marginTop: '14px', background: '#0d0709', padding: '12px', borderRadius: '6px' }}>
                        <div style={{ width: '100%', maxHeight: '220px', overflow: 'hidden', borderRadius: '4px' }}>
                          {articleForm.videoUrl ? (
                            <video
                              src={getDeliveryVideoUrl(articleForm.videoUrl)}
                              poster={articleForm.videoPosterUrl || articleForm.videoThumbnailUrl || getVideoThumbnailUrl(articleForm.videoUrl) || articleForm.imageUrl}
                              controls
                              style={{ width: '100%', maxHeight: '200px', display: 'block', background: '#000' }}
                            />
                          ) : (
                            <img
                              src={articleForm.videoPosterUrl || articleForm.videoThumbnailUrl || articleForm.imageUrl}
                              alt="Video Poster Preview"
                              style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                            />
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                          {articleForm.videoUrl && (
                            <button
                              type="button"
                              onClick={() => setArticleForm((prev) => ({ ...prev, videoUrl: '', videoThumbnailUrl: '' }))}
                              className="admin-btn-remove-img"
                            >
                              Remove Video
                            </button>
                          )}
                          {articleForm.videoPosterUrl && (
                            <button
                              type="button"
                              onClick={() => setArticleForm((prev) => ({ ...prev, videoPosterUrl: '' }))}
                              className="admin-btn-remove-img"
                              style={{ background: '#776e65' }}
                            >
                              Remove Custom Poster (Use Auto JPG)
                            </button>
                          )}
                          {(articleForm.videoThumbnailUrl || getVideoThumbnailUrl(articleForm.videoUrl)) && (
                            <a
                              href={articleForm.videoThumbnailUrl || getVideoThumbnailUrl(articleForm.videoUrl)}
                              target="_blank"
                              rel="noreferrer"
                              style={{ fontSize: '11px', color: '#f3c27b', textDecoration: 'underline', marginLeft: 'auto' }}
                            >
                              View Auto Thumbnail (.jpg)
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="admin-thumb-picker-container">
                    <div className="admin-image-picker-row">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setArticleForm, 'imageUrl')}
                        className="admin-file-input"
                        disabled={uploadingImage}
                      />
                      <span className="admin-or-divider">OR</span>
                      <input
                        type="text"
                        placeholder="Paste image URL (e.g. Cloudinary CDN)"
                        value={articleForm.imageUrl || ''}
                        onChange={(e) => setArticleForm({ ...articleForm, imageUrl: e.target.value })}
                        className="admin-input"
                      />
                    </div>
                    {uploadingImage && <p className="admin-uploading-text">Uploading image to Cloudinary...</p>}
                    {(articleForm.imageUrl || DEFAULT_ARTICLE_COVER_IMAGES[articleForm.id] || DEFAULT_ARTICLE_COVER_IMAGES[articleForm._id]) && (
                      <div className="admin-img-preview-box">
                        <div className="admin-preview-img-wrapper" style={{ position: 'relative' }}>
                          <img
                            src={articleForm.imageUrl || DEFAULT_ARTICLE_COVER_IMAGES[articleForm.id] || DEFAULT_ARTICLE_COVER_IMAGES[articleForm._id]}
                            alt="Cover Preview"
                            className="admin-preview-img"
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                          />
                          {!articleForm.imageUrl && (DEFAULT_ARTICLE_COVER_IMAGES[articleForm.id] || DEFAULT_ARTICLE_COVER_IMAGES[articleForm._id]) && (
                            <span style={{ position: 'absolute', bottom: '6px', left: '6px', background: 'rgba(42, 157, 143, 0.9)', color: '#fff', fontSize: '10px', padding: '2px 6px', borderRadius: '3px', fontWeight: 600 }}>
                              Default Archive Cover
                            </span>
                          )}
                          {articleForm.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setArticleForm((prev) => ({ ...prev, imageUrl: '' }))}
                              className="admin-img-remove-btn-corner"
                              title="Remove custom cover image (✕)"
                              aria-label="Remove image"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </div>
                        {articleForm.imageUrl ? (
                          <button
                            type="button"
                            onClick={() => setArticleForm((prev) => ({ ...prev, imageUrl: '' }))}
                            className="admin-btn-remove-img"
                          >
                            Remove Custom Photo
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setArticleForm((prev) => ({
                              ...prev,
                              imageUrl: DEFAULT_ARTICLE_COVER_IMAGES[prev.id] || DEFAULT_ARTICLE_COVER_IMAGES[prev._id] || ''
                            }))}
                            className="admin-btn-secondary"
                            style={{ fontSize: '11px', padding: '4px 8px', marginTop: '6px' }}
                          >
                            Set Default as Custom URL
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 📷 COVER PHOTO / VIDEO CAPTION */}
              <div className="admin-form-group">
                <label style={{ fontWeight: 600, color: '#3d342f' }}>
                  {articleForm.featuredMediaType === 'video' ? 'Video Spotlight Caption / Description' : 'Cover / Hero Photo Caption'}
                </label>
                <input
                  type="text"
                  placeholder={articleForm.featuredMediaType === 'video' ? 'e.g. FUN AND FROLIC : A video collage of activities In Swayamkrushi' : 'Caption for cover / hero photo...'}
                  value={articleForm.imageAlt || ''}
                  onChange={(e) => setArticleForm((prev) => ({ ...prev, imageAlt: e.target.value }))}
                  className="admin-input"
                />
                <span className="admin-form-hint" style={{ fontSize: '11px', color: '#776e65', marginTop: '4px', display: 'block' }}>
                  {articleForm.featuredMediaType === 'video'
                    ? 'This caption is displayed directly beneath the spotlight video on article cards, home page, and story reader.'
                    : 'This caption is displayed directly beneath the cover photo on cards and in the article header.'}
                </span>
              </div>

              {/* 🖼️ STORY MEDIA (PHOTOS & VIDEOS) & INDIVIDUAL CAPTIONS */}
              <div className="admin-form-group" style={{ background: '#fdfbf7', border: '1px solid #ebd9c8', borderRadius: '8px', padding: '16px', marginTop: '6px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#3d342f', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FileImage size={16} color="#6e1e38" /> Story Media & Individual Captions (Photos & Videos)
                    </h4>
                    <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#776e65' }}>
                      Every photo and video has its own dedicated caption box directly beneath it. You can edit any caption, upload new photos or videos, or add URLs below.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <label className="admin-btn-secondary" style={{ cursor: 'pointer', margin: 0, fontSize: '12px', padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Upload size={14} /> + Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleUploadStoryImage}
                        disabled={uploadingStoryImage}
                      />
                    </label>
                    <label className="admin-btn-secondary" style={{ cursor: 'pointer', margin: 0, fontSize: '12px', padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#3d342f', color: '#ffffff' }}>
                      <Video size={14} /> + Upload Video
                      <input
                        type="file"
                        accept="video/*"
                        style={{ display: 'none' }}
                        onChange={handleUploadStoryVideo}
                        disabled={uploadingStoryVideo}
                      />
                    </label>
                    <button
                      type="button"
                      className="admin-btn-secondary"
                      style={{ fontSize: '12px', padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                      onClick={handleAddStoryImageUrl}
                    >
                      <Plus size={14} /> + Add Photo URL
                    </button>
                    <button
                      type="button"
                      className="admin-btn-secondary"
                      style={{ fontSize: '12px', padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                      onClick={handleAddStoryVideoUrl}
                    >
                      <Plus size={14} /> + Add Video URL
                    </button>
                  </div>
                </div>

                {(uploadingStoryImage || uploadingStoryVideo) && (
                  <p style={{ fontSize: '12px', color: '#6e1e38', fontWeight: 600, margin: '8px 0' }}>
                    {uploadingStoryImage ? 'Uploading story photo to Cloudinary CDN...' : 'Uploading story video to Cloudinary CDN (this may take a few moments)...'}
                  </p>
                )}

                {(!articleForm.images || articleForm.images.length === 0) ? (
                  <div style={{ textAlign: 'center', padding: '24px 12px', background: '#fff', border: '1px dashed #d7ccc8', borderRadius: '6px' }}>
                    <FileImage size={28} color="#bcaaa4" style={{ margin: '0 auto 6px', display: 'block' }} />
                    <p style={{ margin: 0, fontSize: '13px', color: '#776e65' }}>No additional story media added yet.</p>
                    <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#9e9087' }}>Click <strong>+ Upload Photo</strong>, <strong>+ Upload Video</strong>, or <strong>+ Add URL</strong> above to add photos and videos with captions.</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
                    {articleForm.images.map((mediaItem, idx) => {
                      const isVid = mediaItem.type === 'video' || isVideoUrl(mediaItem.url)
                      return (
                        <div
                          key={idx}
                          style={{
                            background: '#ffffff',
                            border: isVid ? '1.5px solid #2a9d8f' : '1px solid #e0d7ce',
                            borderRadius: '6px',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                          }}
                        >
                          {/* Media Preview Box */}
                          <div style={{ position: 'relative', height: '170px', background: '#1c1917' }}>
                            {isVid ? (
                              <video
                                src={mediaItem.url}
                                controls
                                muted
                                playsInline
                                preload="metadata"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                              />
                            ) : (
                              <img
                                src={mediaItem.url}
                                alt={mediaItem.caption || `Story photo ${idx + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                onError={(e) => { e.currentTarget.style.display = 'none' }}
                              />
                            )}

                            {/* Badge */}
                            <div
                              style={{
                                position: 'absolute',
                                top: '6px',
                                left: '6px',
                                background: isVid ? 'rgba(42, 157, 143, 0.92)' : 'rgba(0,0,0,0.68)',
                                color: '#fff',
                                fontSize: '11px',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                              }}
                            >
                              {isVid ? <Video size={12} /> : <FileImage size={12} />}
                              {isVid ? `Video #${idx + 1}` : `Photo #${idx + 1}`}
                            </div>

                            {/* Corner action buttons */}
                            <div style={{ position: 'absolute', top: '6px', right: '6px', display: 'flex', gap: '4px' }}>
                              <button
                                type="button"
                                onClick={() => handleEditStoryMediaUrl(idx)}
                                style={{ background: 'rgba(255,255,255,0.92)', border: 'none', borderRadius: '4px', padding: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                title="Edit URL"
                              >
                                <Edit3 size={13} color="#3d342f" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveStoryMedia(idx)}
                                style={{ background: 'rgba(110, 30, 56, 0.92)', border: 'none', borderRadius: '4px', padding: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                title="Delete this item"
                              >
                                <X size={13} color="#ffffff" />
                              </button>
                            </div>
                          </div>

                          {/* Dedicated Caption Input Box DIRECTLY BELOW this media */}
                          <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, background: '#faf8f5', borderTop: '1px solid #ebd9c8' }}>
                            <label style={{ fontSize: '11px', fontWeight: 700, color: '#4a3f35', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span>Caption for {isVid ? 'Video' : 'Photo'} #{idx + 1}:</span>
                            </label>
                            <textarea
                              rows={2}
                              value={mediaItem.caption || ''}
                              onChange={(e) => handleUpdateStoryMediaCaption(idx, e.target.value)}
                              placeholder={`Enter caption describing ${isVid ? 'video' : 'photo'} #${idx + 1}...`}
                              className="admin-input"
                              style={{
                                fontSize: '12px',
                                padding: '7px 9px',
                                minHeight: '52px',
                                resize: 'vertical',
                                background: '#ffffff',
                                border: '1px solid #cbbaa8',
                                borderRadius: '4px',
                                lineHeight: 1.35
                              }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', color: '#887b70' }}>
                              <span title={mediaItem.url} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '170px' }}>
                                {mediaItem.url ? mediaItem.url.split('/').pop() : 'No URL'}
                              </span>
                              <a href={mediaItem.url} target="_blank" rel="noreferrer" style={{ color: '#6e1e38', textDecoration: 'underline' }}>
                                View full
                              </a>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* 🌟 TIPTAP RICH TEXT & MEDIA EDITOR */}
              <div className="admin-form-group">
                <label>Article Body & Rich Story Content (Tiptap Editor)</label>
                <p style={{ fontSize: '12px', color: '#776e65', margin: '0 0 8px 0' }}>
                  Use formatting tools below to add headings, bold/italics, quotes, alignments, multiple inline images to Cloudinary, and YouTube videos.
                </p>
                <TiptapEditor
                  content={articleForm.contentHtml}
                  onChange={(html) => setArticleForm((prev) => ({ ...prev, contentHtml: html }))}
                  placeholder="Type your story here... You can embed photos, format headings, and add quotes."
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Display Priority / Order</label>
                  <input
                    type="number"
                    value={articleForm.order}
                    onChange={(e) => setArticleForm({ ...articleForm, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
                <div className="admin-form-group admin-checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={articleForm.featured}
                      onChange={(e) => setArticleForm({ ...articleForm, featured: e.target.checked })}
                    />
                    Mark as Spotlight / Featured Article
                  </label>
                </div>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowArticleModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Check size={15} />
                  <span>{editingArticle ? 'Save Changes' : 'Publish Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: ACCOLADE CREATE / EDIT ──────────────────────────────── */}
      {showAccoladeModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingAccolade ? 'Edit Accolade' : 'Add New Accolade'}</h2>
              <button onClick={() => setShowAccoladeModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAccolade}>
              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Year *</label>
                  <input
                    type="text"
                    required
                    value={accoladeForm.year}
                    onChange={(e) => setAccoladeForm({ ...accoladeForm, year: e.target.value })}
                    placeholder="e.g. 2004 or 1999"
                    className="admin-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Badge / Category</label>
                  <input
                    type="text"
                    value={accoladeForm.badge}
                    onChange={(e) => setAccoladeForm({ ...accoladeForm, badge: e.target.value })}
                    placeholder="e.g. National Honor"
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Accolade Title *</label>
                <input
                  type="text"
                  required
                  value={accoladeForm.title}
                  onChange={(e) => setAccoladeForm({ ...accoladeForm, title: e.target.value })}
                  placeholder="e.g. National Award from President Dr. A.P.J. Abdul Kalam"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Presented By / Presenter</label>
                <input
                  type="text"
                  value={accoladeForm.presentedBy}
                  onChange={(e) => setAccoladeForm({ ...accoladeForm, presentedBy: e.target.value })}
                  placeholder="e.g. Ministry of Social Justice & Empowerment"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={accoladeForm.shortDesc}
                  onChange={(e) => setAccoladeForm({ ...accoladeForm, shortDesc: e.target.value })}
                  className="admin-textarea"
                />
              </div>

              <div className="admin-form-group">
                <label>Full Story / Description</label>
                <textarea
                  rows={3}
                  value={accoladeForm.fullDesc}
                  onChange={(e) => setAccoladeForm({ ...accoladeForm, fullDesc: e.target.value })}
                  className="admin-textarea"
                />
              </div>

              <div className="admin-form-group">
                <label>Photo / Award Image (Upload to Cloudinary)</label>
                <div className="admin-image-picker-row">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, setAccoladeForm, 'imageUrl')}
                    className="admin-file-input"
                    disabled={uploadingImage}
                  />
                  <span className="admin-or-divider">OR</span>
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={accoladeForm.imageUrl}
                    onChange={(e) => setAccoladeForm({ ...accoladeForm, imageUrl: e.target.value })}
                    className="admin-input"
                  />
                </div>
                {accoladeForm.imageUrl && (
                  <div className="admin-img-preview-box">
                    <div className="admin-preview-img-wrapper">
                      <img src={accoladeForm.imageUrl} alt="Preview" className="admin-preview-img" />
                      <button
                        type="button"
                        onClick={() => setAccoladeForm((prev) => ({ ...prev, imageUrl: '' }))}
                        className="admin-img-remove-btn-corner"
                        title="Remove image (✕)"
                        aria-label="Remove image"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAccoladeForm((prev) => ({ ...prev, imageUrl: '' }))}
                      className="admin-btn-remove-img"
                    >
                      Remove Photo
                    </button>
                  </div>
                )}
              </div>

              <div className="admin-form-group admin-checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={accoladeForm.isFeatured}
                    onChange={(e) => setAccoladeForm({ ...accoladeForm, isFeatured: e.target.checked })}
                  />
                  Set as Highlighted Pinnacle Award (Main Spotlight)
                </label>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAccoladeModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Check size={15} />
                  <span>{editingAccolade ? 'Save Changes' : 'Add Accolade'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: CERTIFICATE UPLOAD ──────────────────────────────────── */}
      {showCertModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>Upload Certificate or Media Document</h2>
              <button onClick={() => setShowCertModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCertificate}>
              <div className="admin-form-group">
                <label>Certificate Title *</label>
                <input
                  type="text"
                  required
                  value={certificateForm.title}
                  onChange={(e) => setCertificateForm({ ...certificateForm, title: e.target.value })}
                  placeholder="e.g. 80G Tax Exemption Certificate"
                  className="admin-input"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Year / Validity</label>
                  <input
                    type="text"
                    value={certificateForm.year}
                    onChange={(e) => setCertificateForm({ ...certificateForm, year: e.target.value })}
                    placeholder="e.g. 2024-2029"
                    className="admin-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Order</label>
                  <input
                    type="number"
                    value={certificateForm.order}
                    onChange={(e) => setCertificateForm({ ...certificateForm, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Caption / Notes</label>
                <input
                  type="text"
                  value={certificateForm.caption}
                  onChange={(e) => setCertificateForm({ ...certificateForm, caption: e.target.value })}
                  placeholder="e.g. Issued by Director of Income Tax"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Certificate Image / Document *</label>
                <div className="admin-image-picker-row">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, setCertificateForm, 'imageUrl')}
                    className="admin-file-input"
                    disabled={uploadingImage}
                  />
                  <span className="admin-or-divider">OR</span>
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={certificateForm.imageUrl}
                    onChange={(e) => setCertificateForm({ ...certificateForm, imageUrl: e.target.value })}
                    className="admin-input"
                    required
                  />
                </div>
                {certificateForm.imageUrl && (
                  <div className="admin-img-preview-box">
                    <div className="admin-preview-img-wrapper">
                      <img src={certificateForm.imageUrl} alt="Preview" className="admin-preview-img" />
                      <button
                        type="button"
                        onClick={() => setCertificateForm((prev) => ({ ...prev, imageUrl: '' }))}
                        className="admin-img-remove-btn-corner"
                        title="Remove document (✕)"
                        aria-label="Remove image"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCertificateForm((prev) => ({ ...prev, imageUrl: '' }))}
                      className="admin-btn-remove-img"
                    >
                      Remove Document
                    </button>
                  </div>
                )}
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowCertModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Upload size={15} />
                  <span>Upload & Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEventModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingEvent ? 'Edit Event Gallery' : 'Add Event'}</h2>
              <button
                onClick={() => {
                  setShowEventModal(false)
                  setEditingEvent(null)
                }}
                className="admin-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEventImage}>
              <div className="admin-form-group">
                <label>Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventImageForm.title}
                  onChange={(e) => setEventImageForm({ ...eventImageForm, title: e.target.value })}
                  placeholder="e.g. Annual Day 2025"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Event Caption <span style={{ fontWeight: 400, color: '#888' }}>(optional — shown under all photos in this event)</span></label>
                <textarea
                  rows={2}
                  value={eventImageForm.caption || ''}
                  onChange={(e) => setEventImageForm({ ...eventImageForm, caption: e.target.value })}
                  placeholder="e.g. Annual Day celebrations at Swayamkrushi campus, March 2025"
                  className="admin-textarea"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="admin-form-group">
                <label>Photos and Videos *</label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleEventMediaUpload}
                  className="admin-file-input"
                  disabled={uploadingImage}
                />
                <p className="admin-media-caption" style={{ marginTop: '8px' }}>
                  Add more files, or click ✕ on a thumbnail to remove that photo or video. Save to keep the changes.
                </p>
                {eventUploadProgress && <p className="admin-uploading-text">{eventUploadProgress}</p>}
                {(eventImageForm.media || []).length > 0 && (
                  <div className="admin-event-thumbs" style={{ marginTop: '12px' }}>
                    {eventImageForm.media.map((file, idx) => {
                      const isVideo = file.mediaType === 'video' || isVideoUrl(file.url)
                      const thumb = file.videoThumbnailUrl || getVideoThumbnailUrl(file.url) || file.url
                      return (
                        <div key={file.url || idx} className="admin-event-thumb">
                          {isVideo ? <img src={thumb} alt="" /> : <img src={file.url} alt="" />}
                          {isVideo && <span className="admin-media-play-badge">▶</span>}
                          <button
                            type="button"
                            className="admin-img-remove-btn-corner"
                            onClick={() => handleRemoveEventMedia(idx)}
                            title="Remove"
                            aria-label="Remove file"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => {
                    setShowEventModal(false)
                    setEditingEvent(null)
                  }}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn-primary"
                  disabled={uploadingImage || !eventImageForm.title.trim() || !(eventImageForm.media || []).length}
                >
                  <Upload size={15} />
                  <span>{uploadingImage ? 'Uploading…' : editingEvent ? 'Save Event' : 'Save Event'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAnnouncementModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingAnnouncement ? 'Edit Announcement' : 'Add Announcement'}</h2>
              <button
                onClick={() => {
                  setShowAnnouncementModal(false)
                  setEditingAnnouncement(null)
                }}
                className="admin-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAnnouncement}>
              <div className="admin-form-group">
                <label>Announcement Title *</label>
                <input
                  type="text"
                  required
                  value={announcementForm.title}
                  onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                  placeholder="e.g. Admissions Open 2026-27"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Description *</label>
                <textarea
                  rows={4}
                  required
                  value={announcementForm.description || ''}
                  onChange={(e) => setAnnouncementForm({ ...announcementForm, description: e.target.value })}
                  placeholder="Write the announcement details visitors will read on the announcement page"
                  className="admin-textarea"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="admin-form-group">
                <label>Images *</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAnnouncementImageUpload}
                  className="admin-file-input"
                  disabled={uploadingImage}
                />
                <p className="admin-media-caption" style={{ marginTop: '8px' }}>
                  Images show below the description on the announcement page, in the order uploaded. Click ✕ to remove one.
                </p>
                {announcementUploadProgress && <p className="admin-uploading-text">{announcementUploadProgress}</p>}
                {(announcementForm.images || []).length > 0 && (
                  <div className="admin-event-thumbs" style={{ marginTop: '12px' }}>
                    {announcementForm.images.map((src, idx) => (
                      <div key={src || idx} className="admin-event-thumb">
                        <img src={src} alt="" />
                        <button
                          type="button"
                          className="admin-img-remove-btn-corner"
                          onClick={() => handleRemoveAnnouncementImage(idx)}
                          title="Remove"
                          aria-label="Remove image"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => {
                    setShowAnnouncementModal(false)
                    setEditingAnnouncement(null)
                  }}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn-primary"
                  disabled={uploadingImage || !announcementForm.title.trim() || !announcementForm.description.trim() || !(announcementForm.images || []).length}
                >
                  <Upload size={15} />
                  <span>{uploadingImage ? 'Uploading…' : editingAnnouncement ? 'Save Announcement' : 'Save Announcement'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: FAQ CREATE / EDIT ────────────────────────────────────── */}
      {showFaqModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingFaq ? 'Edit FAQ Item' : 'Add New FAQ Item'}</h2>
              <button onClick={() => setShowFaqModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveFaq}>
              <div className="admin-form-group">
                <label>Question *</label>
                <input
                  type="text"
                  required
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  placeholder="e.g. How can I sponsor a resident?"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label>Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  placeholder="Detailed answer for visitors..."
                  className="admin-textarea"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={faqForm.category}
                    onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
                    placeholder="General / Admissions / Donations"
                    className="admin-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Order</label>
                  <input
                    type="number"
                    value={faqForm.order}
                    onChange={(e) => setFaqForm({ ...faqForm, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowFaqModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Check size={15} />
                  <span>{editingFaq ? 'Save Changes' : 'Create FAQ'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: INSIDERS VIDEO CREATE / EDIT ─────────────────────────── */}
      {showInsiderModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '720px' }}>
            <div className="admin-modal-header">
              <div>
                <h2>{editingInsider ? `Edit Story: ${editingInsider.name}` : 'Add New Insider Video Story'}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#665c54' }}>
                  {editingInsider ? 'Update speaker details, change video files, or edit quote text.' : 'Fill in the speaker info, upload thumbnail & video file, and set the featured quote.'}
                </p>
              </div>
              <button onClick={() => setShowInsiderModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveInsider}>
              {/* SECTION 1: SPEAKER & CATEGORY */}
              <div className="admin-form-card">
                <h3 className="admin-form-card-title">
                  <Users size={15} /> 1. Speaker & Role Information
                </h3>
                
                <div className="admin-grid-2">
                  <div className="admin-form-group">
                    <label>Speaker Name *</label>
                    <input
                      type="text"
                      required
                      value={insiderForm.name}
                      onChange={(e) => setInsiderForm({ ...insiderForm, name: e.target.value })}
                      placeholder="e.g. Ms Manjulaa Kalyaan"
                      className="admin-input"
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Category *</label>
                    <select
                      value={insiderForm.category}
                      onChange={(e) => setInsiderForm({ ...insiderForm, category: e.target.value })}
                      className="admin-select"
                    >
                      <option value="Educators & Staff">Educators & Staff</option>
                      <option value="Therapists">Therapists</option>
                      <option value="Alumni & Trainees">Alumni & Trainees</option>
                      <option value="Parents & Families">Parents & Families</option>
                    </select>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Designation / Role / Organization *</label>
                  <input
                    type="text"
                    required
                    value={insiderForm.role}
                    onChange={(e) => setInsiderForm({ ...insiderForm, role: e.target.value })}
                    placeholder="e.g. Founder & Director, Swayamkrushi"
                    className="admin-input"
                  />
                </div>

                <div className="admin-grid-3">
                  <div className="admin-form-group">
                    <label>Eyebrow Tag</label>
                    <input
                      type="text"
                      value={insiderForm.tag}
                      onChange={(e) => setInsiderForm({ ...insiderForm, tag: e.target.value })}
                      placeholder="e.g. FOUNDER REFLECTIONS"
                      className="admin-input"
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Department Badge</label>
                    <input
                      type="text"
                      value={insiderForm.orgBadge}
                      onChange={(e) => setInsiderForm({ ...insiderForm, orgBadge: e.target.value })}
                      placeholder="e.g. DIRECTOR / CLINIC / ALUMNUS"
                      className="admin-input"
                    />
                  </div>

                  <div className="admin-form-group">
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>Duration</span>
                      <span style={{ fontSize: '11px', color: '#6e1e38', fontWeight: 700 }}>
                        {insiderForm.duration ? `Auto: ${insiderForm.duration}` : 'Auto-detected'}
                      </span>
                    </label>
                    <input
                      type="text"
                      value={insiderForm.duration}
                      onChange={(e) => setInsiderForm({ ...insiderForm, duration: e.target.value })}
                      placeholder="e.g. 2:18 (Auto-extracted from video)"
                      className="admin-input"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: MEDIA UPLOADS (THUMBNAIL & VIDEO) */}
              <div className="admin-form-card">
                <h3 className="admin-form-card-title">
                  <Video size={15} /> 2. Media Uploads & Video File
                </h3>

                {/* Thumbnail Upload */}
                <div className="admin-form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Upload size={13} /> Video Thumbnail Image
                  </label>
                  <div className="admin-file-upload-row" style={{ marginTop: '6px' }}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      className="admin-file-input"
                      disabled={uploadingThumbnail}
                    />
                    <span className="admin-or-divider">OR URL</span>
                    <input
                      type="text"
                      placeholder="Paste thumbnail URL"
                      value={insiderForm.thumbnail}
                      onChange={(e) => setInsiderForm({ ...insiderForm, thumbnail: e.target.value })}
                      className="admin-input"
                      style={{ flex: 1, minWidth: '180px' }}
                    />
                  </div>
                  {uploadingThumbnail && (
                    <p className="admin-uploading-text">Uploading thumbnail image to Cloudinary...</p>
                  )}
                  {insiderForm.thumbnail && (
                    <div className="admin-img-preview-box" style={{ marginTop: '8px' }}>
                      <img src={insiderForm.thumbnail} alt="Thumbnail Preview" className="admin-preview-img" style={{ maxHeight: '110px' }} />
                      <button
                        type="button"
                        onClick={() => setInsiderForm({ ...insiderForm, thumbnail: '' })}
                        className="admin-btn-remove-img"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Video Upload */}
                <div className="admin-form-group">
                  <label style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Play size={13} /> Video Media File (MP4, Cloudinary Video, WebM)
                  </label>
                  <div className="admin-file-upload-row" style={{ marginTop: '6px' }}>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/ogg,video/quicktime"
                      onChange={handleVideoUpload}
                      className="admin-file-input"
                      disabled={uploadingVideo}
                    />
                    <span className="admin-or-divider">OR URL</span>
                    <input
                      type="text"
                      placeholder="Paste video file URL or Cloudinary stream link"
                      value={insiderForm.videoUrl}
                      onChange={(e) => {
                        const url = e.target.value
                        setInsiderForm({ ...insiderForm, videoUrl: url })
                        if (url && (url.startsWith('http') || url.startsWith('blob:') || url.startsWith('data:'))) {
                          try {
                            const v = document.createElement('video')
                            v.preload = 'metadata'
                            v.src = url
                            v.onloadedmetadata = () => {
                              const sec = Math.round(v.duration)
                              if (!isNaN(sec) && sec > 0) {
                                const mins = Math.floor(sec / 60)
                                const rem = sec % 60
                                const fmt = `${mins}:${rem.toString().padStart(2, '0')}`
                                setInsiderForm((prev) => ({ ...prev, duration: fmt }))
                              }
                            }
                          } catch (err) {}
                        }
                      }}
                      className="admin-input"
                      style={{ flex: 1, minWidth: '180px' }}
                    />
                  </div>
                  {uploadingVideo && (
                    <p className="admin-uploading-text">Uploading video to Cloudinary & auto-calculating duration...</p>
                  )}
                  {insiderForm.videoUrl && (
                    <div style={{ marginTop: '10px', borderRadius: '6px', overflow: 'hidden', background: '#000', maxHeight: '140px', position: 'relative' }}>
                      <video
                        src={getDeliveryVideoUrl(insiderForm.videoUrl)}
                        controls
                        onLoadedMetadata={(e) => {
                          const sec = Math.round(e.target.duration)
                          if (!isNaN(sec) && sec > 0) {
                            const mins = Math.floor(sec / 60)
                            const rem = sec % 60
                            const fmt = `${mins}:${rem.toString().padStart(2, '0')}`
                            setInsiderForm((prev) => ({ ...prev, duration: fmt }))
                          }
                        }}
                        style={{ width: '100%', maxHeight: '140px', objectFit: 'contain' }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION 3: QUOTE & STORY DESCRIPTION */}
              <div className="admin-form-card">
                <h3 className="admin-form-card-title">
                  <Sparkles size={15} /> 3. Featured Quote & Story Description
                </h3>

                <div className="admin-form-group">
                  <label>Featured Quote (Key Highlight shown on Card)</label>
                  <textarea
                    rows={2}
                    value={insiderForm.quote}
                    onChange={(e) => setInsiderForm({ ...insiderForm, quote: e.target.value })}
                    placeholder="e.g. Every child deserves to live their best life. We don’t just teach them daily routines; we give them dignity and a lifelong family."
                    className="admin-textarea"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Story Description / Transcript Summary</label>
                  <textarea
                    rows={3}
                    value={insiderForm.description}
                    onChange={(e) => setInsiderForm({ ...insiderForm, description: e.target.value })}
                    placeholder="Full background context, narrative, or interview description..."
                    className="admin-textarea"
                  />
                </div>
              </div>

              {/* SECTION 4: DISPLAY ORDER & STATUS */}
              <div className="admin-form-card">
                <h3 className="admin-form-card-title">
                  <Layers size={15} /> 4. Visibility & Wall Placement
                </h3>

                <div className="admin-grid-2">
                  <div className="admin-form-group">
                    <label>Display Order (Lower numbers show first)</label>
                    <input
                      type="number"
                      value={insiderForm.order}
                      onChange={(e) => setInsiderForm({ ...insiderForm, order: Number(e.target.value) })}
                      className="admin-input"
                    />
                  </div>

                  <div className="admin-form-group admin-checkbox-group" style={{ marginTop: '24px' }}>
                    <label>
                      <input
                        type="checkbox"
                        checked={insiderForm.active}
                        onChange={(e) => setInsiderForm({ ...insiderForm, active: e.target.checked })}
                      />
                      <span><strong>Publish Live</strong> on public Insiders wall</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowInsiderModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Check size={16} />
                  <span>{editingInsider ? 'Save Changes' : 'Publish Video Story'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: VIDEO PREVIEW ────────────────────────────────────────── */}
      {previewingVideo && (
        <div className="admin-modal-overlay" onClick={() => setPreviewingVideo(null)}>
          <div className="admin-modal" style={{ maxWidth: '640px', background: '#ffffff', padding: '0', overflow: 'hidden' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#1b1418' }}>
              <button
                onClick={() => setPreviewingVideo(null)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 10,
                  background: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={16} />
              </button>

              {previewingVideo.videoUrl ? (
                <video
                  src={getDeliveryVideoUrl(previewingVideo.videoUrl)}
                  poster={previewingVideo.thumbnail}
                  controls
                  autoPlay
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                  {previewingVideo.thumbnail && (
                    <img src={previewingVideo.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#6e1e38', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Play size={24} fill="currentColor" />
                    </div>
                    <span style={{ fontSize: '12px', color: '#f7f5f0' }}>No direct video file uploaded (Audio/Text story)</span>
                  </div>
                </div>
              )}
            </div>

            <div style={{ padding: '20px 24px' }}>
              <span style={{ color: '#6e1e38', fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                {previewingVideo.tag} · {previewingVideo.duration}
              </span>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '20px', color: '#2d161e', margin: '4px 0 2px' }}>
                {previewingVideo.name}
              </h2>
              <p style={{ fontSize: '13px', color: '#666', margin: '0 0 14px' }}>
                {previewingVideo.role}
              </p>

              {previewingVideo.quote && (
                <blockquote style={{ background: '#fbf9f5', borderLeft: '3px solid #6e1e38', padding: '10px 14px', margin: '0 0 12px', fontStyle: 'italic', fontSize: '13.5px', color: '#333' }}>
                  “{previewingVideo.quote}”
                </blockquote>
              )}

              {previewingVideo.description && (
                <p style={{ fontSize: '13px', lineHeight: 1.5, color: '#555', margin: 0 }}>
                  {previewingVideo.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: MANAGING COMMITTEE CREATE / EDIT ─────────────────────── */}
      {showCommitteeModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '680px' }}>
            <div className="admin-modal-header">
              <h2>{editingCommitteeMember ? `Edit Member: ${editingCommitteeMember.name}` : 'Add New Committee Member'}</h2>
              <button onClick={() => setShowCommitteeModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCommittee}>
              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={committeeForm.name}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, name: e.target.value })}
                    placeholder="e.g. Dr. Manjulaa Kalyaan"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Governance Category *</label>
                  <select
                    value={committeeForm.roleCategory}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, roleCategory: e.target.value })}
                    className="admin-select"
                  >
                    <option value="Founder">Founder Director</option>
                    <option value="Patron">Patron</option>
                    <option value="Presidency">Presidency (President / VP)</option>
                    <option value="Secretariat">Secretariat (Secretary)</option>
                    <option value="Executive">Executive Committee</option>
                    <option value="General">General Board</option>
                  </select>
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Board Role Title *</label>
                  <input
                    type="text"
                    required
                    value={committeeForm.role}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, role: e.target.value })}
                    placeholder="e.g. Founder & Director or President"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Card Badge Text</label>
                  <input
                    type="text"
                    value={committeeForm.badge}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, badge: e.target.value })}
                    placeholder="e.g. FOUNDER DIRECTOR or PRESIDENT"
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Official Designation</label>
                  <input
                    type="text"
                    value={committeeForm.designation}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, designation: e.target.value })}
                    placeholder="e.g. Founder Director, Swayamkrushi or Advocate, Supreme Court BAR"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Color Theme</label>
                  <select
                    value={committeeForm.colorTheme}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, colorTheme: e.target.value })}
                    className="admin-select"
                  >
                    <option value="burgundy">Burgundy / Claret (Founder & Leadership)</option>
                    <option value="gold">Gold / Amber (Patrons & Honors)</option>
                    <option value="indigo">Indigo / Royal Blue (Presidency & Secretariat)</option>
                    <option value="slate">Slate / Charcoal (Executive Members)</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Key Credentials & Honors</label>
                <input
                  type="text"
                  value={committeeForm.credentials}
                  onChange={(e) => setCommitteeForm({ ...committeeForm, credentials: e.target.value })}
                  placeholder="e.g. Four-time National Award Winner · RCI Nominated Expert"
                  className="admin-input"
                />
              </div>

              {/* Portrait Image */}
              <div className="admin-form-group">
                <label>Portrait Photo (Upload or Paste URL)</label>
                <div className="admin-image-picker-row">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, setCommitteeForm, 'image')}
                    className="admin-file-input"
                    disabled={uploadingImage}
                  />
                  <span className="admin-or-divider">OR</span>
                  <input
                    type="text"
                    placeholder="Paste image URL (e.g. Cloudinary / Imgur)"
                    value={committeeForm.image}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, image: e.target.value })}
                    className="admin-input"
                  />
                </div>
                {uploadingImage && <p className="admin-uploading-text">Uploading photo to Cloudinary...</p>}
                {committeeForm.image && (
                  <div className="admin-img-preview-box" style={{ marginTop: '10px' }}>
                    <div className="admin-preview-img-wrapper" style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden' }}>
                      <img src={committeeForm.image} alt="Portrait Preview" className="admin-preview-img" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                      <button
                        type="button"
                        onClick={() => setCommitteeForm((prev) => ({ ...prev, image: '' }))}
                        className="admin-img-remove-btn-corner"
                        title="Remove photo"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCommitteeForm((prev) => ({ ...prev, image: '' }))}
                      className="admin-btn-remove-img"
                    >
                      Remove Photo (Use Monogram)
                    </button>
                  </div>
                )}
              </div>

              <div className="admin-form-group">
                <label>Biography & Governance Profile *</label>
                <textarea
                  rows={4}
                  required
                  value={committeeForm.bio}
                  onChange={(e) => setCommitteeForm({ ...committeeForm, bio: e.target.value })}
                  placeholder="Comprehensive profile, background, societal contributions, and role at Swayamkrushi..."
                  className="admin-textarea"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={committeeForm.tags}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, tags: e.target.value })}
                    placeholder="e.g. Founded 1991, 4x National Awardee, Group Homes Pioneer"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Display Order / Priority</label>
                  <input
                    type="number"
                    value={committeeForm.order}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowCommitteeModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" style={{ background: '#6e1e38' }}>
                  <Check size={16} />
                  <span>{editingCommitteeMember ? 'Save Changes' : 'Add Committee Member'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: MEDIA BUZZ & PRESS CREATE / EDIT ─────────────────────── */}
      {showMediaBuzzModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '680px' }}>
            <div className="admin-modal-header">
              <h2>{editingMediaBuzz ? `Edit Press: ${editingMediaBuzz.title}` : 'Add New Media Buzz Report'}</h2>
              <button onClick={() => setShowMediaBuzzModal(false)} className="admin-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveMediaBuzz}>
              <div className="admin-form-group">
                <label>Article Headline / Report Title *</label>
                <input
                  type="text"
                  required
                  value={mediaBuzzForm.title}
                  onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, title: e.target.value })}
                  placeholder="e.g. NGO Celebrates 35 Years of Serving Persons with Intellectual Disabilities"
                  className="admin-input"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Publication / News Outlet *</label>
                  <input
                    type="text"
                    required
                    value={mediaBuzzForm.outlet}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, outlet: e.target.value })}
                    placeholder="e.g. The Hindu, Sakshi, Telangana Today, NewsMeter"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Outlet Type *</label>
                  <select
                    value={mediaBuzzForm.outletType}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, outletType: e.target.value })}
                    className="admin-select"
                  >
                    <option value="Print & Newspapers">Print & Newspapers</option>
                    <option value="Digital & Magazines">Digital & Magazines</option>
                    <option value="TV & Broadcast">TV & Broadcast</option>
                    <option value="Radio & Podcasts">Radio & Podcasts</option>
                  </select>
                </div>
              </div>

              <div className="admin-grid-3">
                <div className="admin-form-group">
                  <label>Publication Date</label>
                  <input
                    type="text"
                    value={mediaBuzzForm.date}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, date: e.target.value })}
                    placeholder="e.g. August 2026 or 09/08/2026"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={mediaBuzzForm.category}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, category: e.target.value })}
                    placeholder="e.g. Newspaper Clipping or In-Depth Feature"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Badge Text</label>
                  <input
                    type="text"
                    value={mediaBuzzForm.badge}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, badge: e.target.value })}
                    placeholder="e.g. THE HINDU SPOTLIGHT"
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-form-group">
                  <label>Article Live URL / Web Link</label>
                  <input
                    type="url"
                    value={mediaBuzzForm.articleUrl}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, articleUrl: e.target.value })}
                    placeholder="https://..."
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Alternative Share / E-Paper Link</label>
                  <input
                    type="url"
                    value={mediaBuzzForm.shareUrl}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, shareUrl: e.target.value })}
                    placeholder="https://share.google/..."
                    className="admin-input"
                  />
                </div>
              </div>

              {/* Media Image / Newspaper Clipping */}
              <div className="admin-form-group">
                <label>Clipping Photo / Cover Image (Upload or Paste URL)</label>
                <div className="admin-image-picker-row">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, setMediaBuzzForm, 'image')}
                    className="admin-file-input"
                    disabled={uploadingImage}
                  />
                  <span className="admin-or-divider">OR</span>
                  <input
                    type="text"
                    placeholder="Paste image URL (e.g. Cloudinary CDN)"
                    value={mediaBuzzForm.image}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, image: e.target.value })}
                    className="admin-input"
                  />
                </div>
                {uploadingImage && <p className="admin-uploading-text">Uploading image to Cloudinary...</p>}
                {mediaBuzzForm.image && (
                  <div className="admin-img-preview-box" style={{ marginTop: '10px' }}>
                    <div className="admin-preview-img-wrapper" style={{ maxHeight: '140px' }}>
                      <img src={mediaBuzzForm.image} alt="Cover Preview" className="admin-preview-img" style={{ maxHeight: '140px', objectFit: 'contain' }} />
                      <button
                        type="button"
                        onClick={() => setMediaBuzzForm((prev) => ({ ...prev, image: '' }))}
                        className="admin-img-remove-btn-corner"
                        title="Remove image"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMediaBuzzForm((prev) => ({ ...prev, image: '' }))}
                      className="admin-btn-remove-img"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>

              <div className="admin-form-group admin-checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={mediaBuzzForm.isClipping}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, isClipping: e.target.checked })}
                  />
                  <span><strong>Physical Newspaper / Magazine Scan Clipping</strong> (Displays scan frame on website)</span>
                </label>
              </div>

              <div className="admin-form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ margin: 0 }}>Excerpt / Summary Preview *</label>
                  <span style={{ fontSize: '12px', color: '#6e1e38', background: '#fbf4f6', border: '1px solid #f2d2dc', padding: '2px 9px', borderRadius: '12px', fontWeight: 600 }}>
                    {(mediaBuzzForm.excerpt || '').length} characters &bull; {(mediaBuzzForm.excerpt?.trim() ? mediaBuzzForm.excerpt.trim().split(/\s+/).filter(Boolean).length : 0)} words added
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  value={mediaBuzzForm.excerpt}
                  onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, excerpt: e.target.value })}
                  placeholder="Key highlight, opening sentences or full summary of the news story..."
                  className="admin-textarea"
                  style={{ minHeight: '90px', resize: 'vertical', lineHeight: '1.5' }}
                />
              </div>

              <div className="admin-grid-3">
                <div className="admin-form-group">
                  <label>Read Time / Format</label>
                  <input
                    type="text"
                    value={mediaBuzzForm.readTime}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, readTime: e.target.value })}
                    placeholder="e.g. 5 min read, Newspaper Report"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={mediaBuzzForm.tags}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, tags: e.target.value })}
                    placeholder="The Hindu, 35th Anniversary"
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Display Priority</label>
                  <input
                    type="number"
                    value={mediaBuzzForm.order}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-form-group admin-checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={mediaBuzzForm.featured}
                    onChange={(e) => setMediaBuzzForm({ ...mediaBuzzForm, featured: e.target.checked })}
                  />
                  <span><strong>Pin to Featured Spotlights</strong> (Highlighted with Gold border at the top of Media Buzz)</span>
                </label>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowMediaBuzzModal(false)}
                  className="admin-btn admin-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" style={{ background: '#ea580c' }}>
                  <Check size={16} />
                  <span>{editingMediaBuzz ? 'Save Changes' : 'Publish Media Buzz Report'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: INTERACTIVE CIRCLE CROPPER ───────────────────────────── */}
      <CircleCropModal
        isOpen={cropModal.isOpen}
        imageSrc={cropModal.imageSrc}
        title={cropModal.title}
        subtitle={cropModal.subtitle}
        onClose={() => setCropModal((prev) => ({ ...prev, isOpen: false }))}
        onSaveCroppedImage={handleSaveCroppedResult}
      />
    </div>
  )
}
