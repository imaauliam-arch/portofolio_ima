/* ==========================================================
   FILE INI ADALAH TEMPAT EDIT UTAMA (project & sertifikat)
   - Ubah teks di dalam tanda kutip "..."
   - Mau tambah? Salin 1 blok {...}, tempel di bawahnya, jangan lupa koma
   - Mau hapus? Hapus 1 blok {...} utuh
   ========================================================== */

const PROJECTS_VISIBLE = 3;   // jumlah project sebelum tombol "Lihat Lebih Banyak"
const CERTS_VISIBLE = 3;      // jumlah sertifikat sebelum tombol "Lihat Lebih Banyak"

/* ---------- SERTIFIKAT ----------
   img   : nama file di folder assets/certificates/
   label : penyelenggara/jenis (huruf besar)   title: judul   year: tahun */
const CERTIFICATES = [
  { img:"certificate-01.jpeg", label:"STUDENT SKILL COMPETITION", title:"Web Technology Certificate as Peserta", year:"2025" },
  { img:"certificate-02.png",  label:"MAGANG / INTERNSHIP", title:"Internship at PT. Piramida Teknologi Informasi", year:"2025" },
  { img:"certificate-03.jpeg", label:"LOMBA KOMPETENSI SISWA", title:"Top 5 Winner - Web Technology", year:"2025" },
  { img:"certificate-04.jpeg", label:"LOMBA KONKITI", title:"Favorite Winner - Web Technology", year:"2024" },
  { img:"certificate-05.jpeg", label:"DICODING ACADEMY", title:"Belajar Dasar AI", year:"2024" },
  { img:"certificate-06.jpeg", label:"DICODING ACADEMY", title:"Belajar Dasar Pemrograman Web", year:"2024" },
  { img:"certificate-07.jpeg", label:"DICODING ACADEMY", title:"Belajar Membuat Front-End Web untuk Pemula", year:"2024" },
  { img:"snbp.jpeg", label:"SNBP", title:"Lulus seleksi penerimaan mahasiswa baru", year:"2026" },
  { img:"top.jpeg",  label:"SISWA TERBAIK", title:"Menjadi Salah satu siswa terbaik", year:"" },
];

/* ---------- PROJECT ---------- */

const projectDetails = {
  eoffice: {
    category: "01 / WEB DEVELOPMENT",
    year: "2025",
    visual: "E-OFFICE WEBSITE",
    title: "E-Office Management System",

    description:
      "A web-based office management system developed to support digital administration and make office activities more organized and efficient.",

    about:
      "This project focuses on developing an e-office website to help manage office administration digitally. The system is designed to simplify document management, improve information accessibility, and support more efficient administrative workflows.",

    features: [
      "Digital document management",
      "Office data management",
      "Administrative information management",
      "Organized data storage",
      "User-friendly interface"
    ],

    tools: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],

    role:
      "Website development, backend implementation, database management, interface development, and website testing."
  },

  digisafe: {
    category: "02 / WEB DEVELOPMENT",
    year: "2026",
    visual: "DIGITAL ACCOUNT SECURITY",
    title: "DigiSafe - Digital Account Security",

    description:
      "A web-based educational platform that provides information and guidance about digital account security and online safety.",

    about:
      "DigiSafe is a website developed to help users understand the importance of protecting their digital accounts. It provides educational content about account security, common digital threats, and practical ways to stay safe online. This project uses native PHP without relying on a PHP framework.",

    features: [
      "Digital security information",
      "Educational content management",
      "Category-based content",
      "Search functionality",
      "Contact and comment features",
      "Admin dashboard",
      "Content management",
      "Activity monitoring"
    ],

    tools: [
      "Native PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "XAMPP"
    ],

    role:
      "System development, database design, backend programming, frontend implementation, and security feature development."
  },

  library: {
    category: "03 / WEB DEVELOPMENT",
    year: "2025",
    visual: "EQUIPMENT BORROWING WEBSITE",
    title: "Equipment Borrowing System",

    description:
      "A web-based equipment borrowing system designed to simplify equipment management and organize borrowing and returning activities.",

    about:
      "This project focuses on developing a digital system for managing equipment borrowing processes. It allows administrators to manage equipment data and borrowing requests, making the process more organized and easier to monitor.",

    features: [
      "User authentication",
      "Equipment data management",
      "Equipment borrowing requests",
      "Borrowing approval management",
      "Equipment return management",
      "Borrowing status tracking",
      "Data management"
    ],

    tools: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],

    role:
      "System development, database design, backend implementation, and frontend interface development."
  },

  ecommerce: {
    category: "04 / WEB DEVELOPMENT",
    year: "2025",
    visual: "E-COMMERCE WEBSITE",
    title: "E-Commerce Website",

    description:
      "A web-based e-commerce platform developed to provide an online shopping experience and simplify product management.",

    about:
      "This project explores the development of an online shopping website where users can browse products and access product information. The system is designed to support basic e-commerce activities through an organized and user-friendly interface.",

    features: [
      "Product catalog",
      "Product detail pages",
      "Product management",
      "Shopping cart",
      "Order management",
      "User authentication",
      "Responsive interface"
    ],

    tools: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],

    role:
      "Website development, database management, backend programming, and frontend interface implementation."
  },

  guestbook: {
    category: "05 / WEB DEVELOPMENT",
    year: "2025",
    visual: "GUEST BOOK WEBSITE",
    title: "Digital Guest Book",

    description:
      "A web-based guest book system designed to record and manage visitor information digitally.",

    about:
      "This project focuses on replacing manual visitor records with a digital guest book. It allows visitors to submit their information through an online form while administrators can manage and review visitor data more easily.",

    features: [
      "Digital visitor registration",
      "Visitor data collection",
      "Guest information management",
      "Visitor record management",
      "Admin dashboard",
      "Data storage and organization"
    ],

    tools: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],

    role:
      "Website development, database design, backend implementation, and user interface development."
  }
};
