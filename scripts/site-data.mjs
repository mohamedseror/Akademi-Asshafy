// Shared data for the English Akademi Asshafy site build.
export const contact = {
  phone: '018-907 1425',
  phoneHref: 'tel:60189071425',
  phone2: '011-2192 0255',
  whatsapp: 'http://wasap.my/60189071425',
  email: 'akademiasshafy@gmail.com',
  address: 'Lot 836, No.1A, Kampung Tok Buak, Tendong, 17030 Pasir Mas, Kelantan Darul Naim',
  addressClass: 'Lot 826, No. 1A, Tingkat 2 (above Farmasi Muammar), Kg. Tok Buak, Tendong, 17030 Pasir Mas, Kelantan Darul Naim',
  facebook: 'https://www.facebook.com/profile.php?id=100040968563860&mibextid=ZbWKwL',
  instagram: 'https://www.instagram.com/akademiasshafy/',
  youtube: 'https://youtube.com/@shafyshow_3042?si=Jis--F6ndwbZxxSo',
  telegram: 'https://t.me/+VXjIY1B_vPRlmZGo'
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/introduction/', children: [
    { label: 'Introduction', href: '/introduction/' },
    { label: 'Teachers', href: '/teachers/' }
  ]},
  { label: 'Class Options', href: '/programs/talaqqi-bersanad/', children: [
    { label: 'Talaqqi Bersanad', href: '/programs/talaqqi-bersanad/' },
    { label: 'Tahsin Tilawah', href: '/programs/tahsin-tilawah/' },
    { label: 'Tahfiz for Children', href: '/programs/tahfiz-children/' },
    { label: 'Tahfiz for Adults', href: '/programs/tahfiz-adults/' },
    { label: 'Tajwid', href: '/programs/tajwid/' },
    { label: 'Qiraati for Children', href: '/programs/qiraati-children/' },
    { label: 'Qiraati for Adults', href: '/programs/qiraati-adults/' },
    { label: 'Arabic Communication', href: '/programs/arabic-communication/' },
    { label: 'Arabic Communication 2', href: '/programs/arabic-communication-2/' },
    { label: 'Arabic for Children', href: '/programs/arabic-for-children/' },
    { label: 'Arabic Grammar', href: '/programs/arabic-grammar/' },
    { label: 'UPKK Preparation', href: '/programs/upkk-preparation/' },
    { label: 'Qiraat Class', href: '/programs/qiraat-class/' }
  ]},
  { label: 'Services', href: '/services/academic-language-precision/', children: [
    { label: 'Academic Language Precision', href: '/services/academic-language-precision/' }
  ]},
  { label: 'Latest News', href: '/news/' },
  { label: 'Payments', href: '/payments/monthly-fee/', children: [
    { label: 'Monthly Fee', href: '/payments/monthly-fee/' },
    { label: 'Donation', href: '/payments/donation/' }
  ]},
  { label: 'Contact', href: '/contact/' }
];

export const heroSlides = [
  { img: 'assets/img/2025/02/Talaqqi-Bersanad-2.jpg', kicker: 'AUTHENTIC CHAIN OF KNOWLEDGE', title: 'Talaqqi Bersanad', text: 'Learn the Quran through a living chain of transmission and receive an Ijazah that connects you to the Prophet Muhammad ﷺ.' },
  { img: 'assets/img/2025/02/Tahsin-Tilawah-2.jpg', kicker: 'BEAUTIFUL RECITATION', title: 'Tahsin Tilawah', text: 'Correct your recitation with proper Makhraj, letter characteristics and Tajwid under patient, experienced teachers.' },
  { img: 'assets/img/2025/01/Tahfiz-Kanak-Kanak-1.jpg', kicker: 'FOR YOUNG LEARNERS', title: 'Tahfiz for Children', text: 'A gentle, structured path for children to memorise the Quran and grow to love the Book of Allah.' },
  { img: 'assets/img/2025/01/Tahfiz-Dewasa-1.jpg', kicker: 'FOR ADULTS', title: 'Tahfiz for Adults', text: 'Begin or improve your Quran memorisation with a method that fits your schedule and your ability.' },
  { img: 'assets/img/2025/01/Qiraati-1.jpg', kicker: 'STEP BY STEP', title: 'Qiraati', text: 'A proven graded method that makes reading the Quran with correct Tajwid easier for every learner.' },
  { img: 'assets/img/2025/01/Tajweed.jpg', kicker: 'THE RULES OF RECITATION', title: 'Tajwid', text: 'Study the rules that beautify and protect your recitation, from Makhraj to Waqf and Ibtida’.' },
  { img: 'assets/img/2025/02/Bahasa-Arab-Komunikasi.jpg', kicker: 'SPEAK THE LANGUAGE OF THE QURAN', title: 'Arabic Communication', text: 'Build confidence in listening, speaking, reading and writing Arabic with an interactive, practical course.' }
];

export const programs = [
  { title: 'Talaqqi Bersanad', text: 'Receive an Ijazah and a connected Sanad through careful, direct recitation to a qualified teacher.', img: 'assets/img/2025/01/TALAQQI-BERSANAD-768x823.jpg', href: '/programs/talaqqi-bersanad/' },
  { title: 'Tahsin Tilawah', text: 'Improve and perfect your Quran recitation with correct Makhraj, letter traits and Tajwid.', img: 'assets/img/2025/01/TAHSIN-TILAWAH-768x823.jpg', href: '/programs/tahsin-tilawah/' },
  { title: 'Tahfiz for Children', text: 'A specially designed memorisation programme for children aged 12 to 17.', img: 'assets/img/2025/01/TAHFIZ-KANAK-KANAK-768x823.jpg', href: '/programs/tahfiz-children/' },
  { title: 'Tahfiz for Adults', text: 'A flexible memorisation path for adults of all ages and backgrounds.', img: 'assets/img/2025/02/Tahfiz-Dewasa-768x823.jpg', href: '/programs/tahfiz-adults/' },
  { title: 'Tajwid', text: 'Learn the rules that make your recitation accurate, beautiful and faithful to the revelation.', img: 'assets/img/2025/02/Tajwid-1-768x823.jpg', href: '/programs/tajwid/' },
  { title: 'Qiraati for Children', text: 'A graded, engaging approach that helps children read the Quran with confidence.', img: 'assets/img/2025/01/QIRAATI-768x823.jpg', href: '/programs/qiraati-children/' },
  { title: 'Qiraati for Adults', text: 'Structured, supportive lessons for adults who want to improve their Quran reading.', img: 'assets/img/2025/02/Qiraat-Dewasa-1-768x823.jpg', href: '/programs/qiraati-adults/' },
  { title: 'Arabic Communication', text: 'Develop all four language skills using the Al-Manhaj Al-Alami series.', img: 'assets/img/2025/01/BAHASA-ARAB-KOMUNIKASI-768x823.jpg', href: '/programs/arabic-communication/' },
  { title: 'Arabic Communication 2', text: 'Continue your Arabic journey with the practical Al Arabiyah Baina Yadaik method.', img: 'assets/img/2025/01/kelas-bahasa-arab-komunikasi-2-768x823.jpg', href: '/programs/arabic-communication-2/' },
  { title: 'Arabic for Children', text: 'Fun, interactive Arabic lessons for children aged 5 to 12.', img: 'assets/img/2025/01/BAHASA-ARAB-KANAK-KANAK-768x823.jpg', href: '/programs/arabic-for-children/' },
  { title: 'Arabic Grammar', text: 'Understand the structure of Arabic from the basics to advanced I’rab.', img: 'assets/img/2025/01/TATABAHASA-BAHASA-ARAB-768x823.jpg', href: '/programs/arabic-grammar/' },
  { title: 'UPKK Preparation', text: 'Focused KAFA exam preparation for Year 4 and Year 5 students.', img: 'assets/img/2025/01/PERSEDIAAN-UPKK-768x823.jpg', href: '/programs/upkk-preparation/' },
  { title: 'Qiraat Class', text: 'Explore the ten authentic recitations of the Quran and their chains of narration.', img: 'assets/img/2025/05/POSTER-QIRAAT-800x800.png', href: '/programs/qiraat-class/' }
];

export const benefits = [
  { ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3.5 2.7 8.5 2.7 12 0v-5"/></svg>', title: 'Experienced Teachers', text: 'Our teachers come from diverse higher-education backgrounds and bring real experience to every class.' },
  { ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>', title: 'Flexible Programmes', text: 'Our programmes are flexible and easy to follow. Choose online or face-to-face learning.' },
  { ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12 12 20 4 12"/><path d="M20 6 12 14 4 6"/></svg>', title: 'Affordable Fees', text: 'Our fees are reasonable compared with the quality of knowledge and study offered.' },
  { ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M17 5v6M14 8h6"/></svg>', title: 'Open to Everyone', text: 'We offer many types of classes suitable for people of all groups and ages.' },
  { ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4V3Z"/><path d="M9 8h6M9 12h4"/></svg>', title: 'Certificates Provided', text: 'Students who successfully complete a course receive a certificate of recognition and confirmation.' }
];

export const testimonials = [
  { img: 'assets/img/2025/01/Feedback-Akademi-Asshafy-1.jpg', name: 'Parent of a Qiraati student', text: 'My child used to struggle with reading the Quran. The Qiraati classes are patient, structured and full of encouragement. The improvement in just a few months was remarkable.' },
  { img: 'assets/img/2025/01/Feedback-Akademi-Asshafy-2.jpg', name: 'Adult learner', text: 'The teachers explain Tajwid clearly and correct every small mistake. I finally feel confident reciting the Quran, and the online recordings make revision easy.' },
  { img: 'assets/img/2025/01/Feedback-Akademi-Asshafy-3.jpg', name: 'Parent of a Tahfiz student', text: 'The memorisation plan is realistic and the follow-up is consistent. My daughter looks forward to every class and has completed her first Juz with a certificate.' },
  { img: 'assets/img/2025/01/Feedback-7.jpg', name: 'Arabic Communication student', text: 'The lessons are practical and lively. I can now hold a simple Arabic conversation and understand the meaning of the prayers I recite every day.' }
];

export const news = [
  { img: 'assets/img/2025/02/Alhamdulillah-Majlis-Khatam-Al-Quran-Qiraati-2024-Akademi-Asshafy-Berjalan-Dengan-Jayanya-1196x800.jpg', title: 'Alhamdulillah! The 2024 Quran Completion & Qiraati Ceremony was a Success', text: 'By the grace of Allah, the ceremony was held with blessings and joy at the Seminar Hall.', href: '/news/' },
  { img: 'assets/img/2025/02/Alhamdulillah-Syukur-di-atas-kejayaan-Kem-Pemantapan-Al-Quran-7.0-1067x800.jpg', title: 'Alhamdulillah! Thank You for the Success of Quran Consolidation Camp 7.0', text: 'Students spent the school holidays reciting, memorising and deepening their knowledge of Tajwid.', href: '/news/' },
  { img: 'assets/img/2025/02/Halaqah-Quran-Ramadhan-1446H-ONLINE-2-1.jpg', title: 'Ramadan Quran Halaqah 1446H – Online', text: 'Complete 30 Juz throughout Ramadan. Open to men and women, with group Tadarrus alongside the Sheikh.', href: '/news/' }
];

export const faqs = [
  ['What makes the teachers at Akademi Asshafy different?', 'Akademi Asshafy has special teachers from Arab countries, especially Egypt, who teach the Quran and Arabic directly. Our Malaysian teachers hold degrees in Islamic studies and have experience educating students. This combination guarantees a high-quality education.'],
  ['Where are the physical class branches?', 'There are three physical branches: Branch 1: Dewan Assyafie, Pasir Mas. Branch 2: Taman Sri Jias, Pasir Mas. Branch 3: Level 2, Farmasi Muammar, Tendong, Pasir Mas. You may choose the branch closest to you.'],
  ['Which platform is used for online classes?', 'Online classes use Google Meet. Reminders and class links are sent each day when a class is scheduled.'],
  ['Will a certificate be given after completing the course?', 'Yes. Certificates are awarded to students who complete Qiraati, the Quran or Arabic courses.'],
  ['Do the teachers have specific qualifications in teaching the Quran?', 'Yes. Our teachers are qualified in religious studies and have experience teaching the Quran to both adults and children.'],
  ['Are there flexible time options for online Quran classes?', 'Yes. For online children’s and adult Quran classes, you can choose the day and time that suits your schedule.'],
  ['Can I choose a female teacher?', 'Yes. We can arrange a female teacher for you.'],
  ['Is a cancelled class counted or replaced?', 'A class cancelled at the last minute is not replaced because the teacher has already waited. If cancellation is notified earlier, the class will be moved to another day. The replacement schedule follows the teacher’s availability.'],
  ['When should the monthly fee be paid?', 'The monthly fee should be paid at the beginning of the month or at any time during that month of classes.'],
  ['Do I need to buy additional learning materials?', 'No. Learning materials are provided by Akademi Asshafy. You do not need to buy additional materials unless stated otherwise.']
];

export const pages = [
  { out: 'introduction/index.html', src: '/pengenalan/', title: 'Introduction', sub: 'Get to know Akademi Asshafy — a centre dedicated to the Quran and the Arabic language.', kind: 'prose' },
  { out: 'teachers/index.html', src: '/tenaga-pengajar/', title: 'Teachers', sub: 'Meet the trained and qualified educators of Akademi Asshafy.', kind: 'teachers' },
  { out: 'programs/talaqqi-bersanad/index.html', src: '/talaqqi-bersanad/', title: 'Talaqqi Bersanad', sub: 'Online and face-to-face Ijazah classes with a connected Sanad.', kind: 'program' },
  { out: 'programs/tahsin-tilawah/index.html', src: '/tahsin-tilawah/', title: 'Tahsin Tilawah', sub: 'Improve and perfect your Quran recitation with correct Tajwid.', kind: 'program' },
  { out: 'programs/tahfiz-children/index.html', src: '/kelas-tahfiz-kanak-kanak/', title: 'Tahfiz for Children', sub: 'Structured Quran memorisation for children aged 12 to 17.', kind: 'program' },
  { out: 'programs/tahfiz-adults/index.html', src: '/tahfiz-dewasa/', title: 'Tahfiz for Adults', sub: 'A flexible memorisation programme for adults of every age.', kind: 'program' },
  { out: 'programs/tajwid/index.html', src: '/tajwid/', title: 'Tajwid', sub: 'Learn the rules that beautify and protect Quran recitation.', kind: 'program' },
  { out: 'programs/qiraati-children/index.html', src: '/qiraati-kanak-kanak/', title: 'Qiraati for Children', sub: 'A graded, enjoyable method for children to read the Quran well.', kind: 'program' },
  { out: 'programs/qiraati-adults/index.html', src: '/qiraati-dewasa/', title: 'Qiraati for Adults', sub: 'Clear, structured Quran reading lessons for adults.', kind: 'program' },
  { out: 'programs/arabic-communication/index.html', src: '/bahasa-arab-komunikasi/', title: 'Arabic Communication', sub: 'Develop listening, speaking, reading and writing skills in Arabic.', kind: 'program' },
  { out: 'programs/arabic-communication-2/index.html', src: '/bahasa-arab-komunikasi-2/', title: 'Arabic Communication 2', sub: 'Continue your Arabic journey with a practical textbook approach.', kind: 'program' },
  { out: 'programs/arabic-for-children/index.html', src: '/bahasa-arab-kanak-kanak/', title: 'Arabic for Children', sub: 'Fun and interactive Arabic lessons for children aged 5 to 12.', kind: 'program' },
  { out: 'programs/arabic-grammar/index.html', src: '/tatabahasa-bahasa-arab/', title: 'Arabic Grammar', sub: 'Understand Arabic structure from the basics to advanced I’rab.', kind: 'program' },
  { out: 'programs/upkk-preparation/index.html', src: '/persediaan-upkk/', title: 'UPKK Preparation', sub: 'Specialised KAFA exam preparation for Year 4 and Year 5 students.', kind: 'program' },
  { out: 'programs/qiraat-class/index.html', src: '/kelas-qiraat/', title: 'Qiraat Class', sub: 'Study the ten authentic recitations and their chains of narration.', kind: 'program' },
  { out: 'services/academic-language-precision/index.html', src: '/ketepatan-bahasa-untuk-penyelidikan-akademik/', title: 'Academic Language Precision', sub: 'Professional language editing and refinement for research and academic documents.', kind: 'prose' },
  { out: 'news/index.html', src: '/berita-terkini/', title: 'Latest News', sub: 'Updates, events and activities from Akademi Asshafy.', kind: 'news' },
  { out: 'privacy/index.html', src: '/dasar-privasi/', title: 'Privacy Policy', sub: 'How we collect, use and protect your personal information.', kind: 'prose' },
  { out: 'terms/index.html', src: '/terma-dan-syarat/', title: 'Terms & Conditions', sub: 'The terms that apply when you use our website and courses.', kind: 'prose' }
];
