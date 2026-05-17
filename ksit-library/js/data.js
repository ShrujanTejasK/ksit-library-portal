// ═══════════════════════════════════════════
// KSIT Library Portal — Mock Data
// ═══════════════════════════════════════════

const BOOKS = [
  { id:1, title:"Engineering Mathematics Vol 1", author:"B.S. Grewal", category:"Mathematics", cover:"https://covers.openlibrary.org/b/id/8739161-L.jpg", available:true, rating:4.5, pages:830, year:2022, isbn:"978-8174091551", description:"A comprehensive guide to engineering mathematics covering calculus, differential equations and linear algebra." },
  { id:2, title:"Data Structures & Algorithms", author:"Thomas H. Cormen", category:"CSE", cover:"https://covers.openlibrary.org/b/id/8408868-L.jpg", available:false, rating:4.8, pages:1292, year:2021, isbn:"978-0262046305", description:"The definitive textbook for algorithms and data structures used in computer science programs worldwide." },
  { id:3, title:"Digital Electronics", author:"Morris Mano", category:"ECE", cover:"https://covers.openlibrary.org/b/id/11068997-L.jpg", available:true, rating:4.3, pages:640, year:2020, isbn:"978-0132103060", description:"Covers logic gates, Boolean algebra, flip-flops, counters and programmable logic devices." },
  { id:4, title:"Fluid Mechanics", author:"Frank White", category:"Mechanical", cover:"https://covers.openlibrary.org/b/id/10521564-L.jpg", available:true, rating:4.2, pages:860, year:2022, isbn:"978-0073398273", description:"Fundamentals of fluid mechanics with practical engineering applications and problem sets." },
  { id:5, title:"Structural Analysis", author:"R.C. Hibbeler", category:"Civil", cover:"https://covers.openlibrary.org/b/id/9256214-L.jpg", available:false, rating:4.4, pages:720, year:2021, isbn:"978-0134610672", description:"Comprehensive coverage of structural analysis methods for civil engineering students." },
  { id:6, title:"Python Crash Course", author:"Eric Matthes", category:"CSE", cover:"https://covers.openlibrary.org/b/id/12547771-L.jpg", available:true, rating:4.7, pages:544, year:2023, isbn:"978-1718502703", description:"A hands-on, project-based introduction to programming using Python." },
  { id:7, title:"Verbal & Non-Verbal Reasoning", author:"R.S. Aggarwal", category:"Aptitude", cover:"https://covers.openlibrary.org/b/id/10804080-L.jpg", available:true, rating:4.6, pages:900, year:2023, isbn:"978-9352534045", description:"Comprehensive reasoning book for aptitude tests and competitive exams." },
  { id:8, title:"GATE 2024 CSE Guide", author:"GKP Editorial", category:"Competitive Exams", cover:"https://covers.openlibrary.org/b/id/8090785-L.jpg", available:true, rating:4.5, pages:1120, year:2023, isbn:"978-9389645231", description:"Complete GATE preparation guide with previous year papers and mock tests." },
  { id:9, title:"Engineering Physics", author:"S.K. Gupta", category:"Engineering", cover:"https://covers.openlibrary.org/b/id/8091016-L.jpg", available:false, rating:4.0, pages:650, year:2021, isbn:"978-8177004427", description:"Physics fundamentals tailored for first-year engineering students." },
  { id:10, title:"Database Management Systems", author:"Ramez Elmasri", category:"CSE", cover:"https://covers.openlibrary.org/b/id/8406786-L.jpg", available:true, rating:4.5, pages:1040, year:2022, isbn:"978-0133970777", description:"Comprehensive coverage of database concepts, design, and SQL programming." },
  { id:11, title:"Signals and Systems", author:"Oppenheim & Willsky", category:"ECE", cover:"https://covers.openlibrary.org/b/id/10760672-L.jpg", available:true, rating:4.3, pages:957, year:2021, isbn:"978-0138147570", description:"Classic textbook covering continuous and discrete-time signal processing." },
  { id:12, title:"Thermodynamics", author:"P.K. Nag", category:"Mechanical", cover:"https://covers.openlibrary.org/b/id/8919141-L.jpg", available:false, rating:4.4, pages:880, year:2022, isbn:"978-1259003622", description:"Engineering thermodynamics with worked examples and applications." },
  { id:13, title:"Quantitative Aptitude", author:"R.S. Aggarwal", category:"Aptitude", cover:"https://covers.openlibrary.org/b/id/9308188-L.jpg", available:true, rating:4.7, pages:1040, year:2023, isbn:"978-9352534388", description:"The go-to book for quantitative aptitude in placements and competitive exams." },
  { id:14, title:"Operating Systems", author:"Abraham Silberschatz", category:"CSE", cover:"https://covers.openlibrary.org/b/id/8408952-L.jpg", available:true, rating:4.6, pages:976, year:2022, isbn:"978-1119800361", description:"Comprehensive OS concepts including processes, memory management and file systems." },
  { id:15, title:"Reinforced Concrete Design", author:"Chu-Kia Wang", category:"Civil", cover:"https://covers.openlibrary.org/b/id/7272578-L.jpg", available:true, rating:4.1, pages:680, year:2021, isbn:"978-0195399431", description:"Design of reinforced concrete structures using ACI and IS codes." },
  { id:16, title:"Machine Learning with Python", author:"Sebastian Raschka", category:"CSE", cover:"https://covers.openlibrary.org/b/id/12547764-L.jpg", available:false, rating:4.8, pages:770, year:2022, isbn:"978-1801819312", description:"Practical machine learning with scikit-learn, Keras and TensorFlow." },
  { id:17, title:"Analog Electronics", author:"Boylestad & Nashelsky", category:"ECE", cover:"https://covers.openlibrary.org/b/id/11068999-L.jpg", available:true, rating:4.2, pages:880, year:2021, isbn:"978-0133380278", description:"Electronic devices and circuits from diodes to amplifiers and oscillators." },
  { id:18, title:"Engineering Drawing", author:"N.D. Bhatt", category:"Engineering", cover:"https://covers.openlibrary.org/b/id/8739154-L.jpg", available:true, rating:4.3, pages:590, year:2022, isbn:"978-9385872976", description:"Standard reference for engineering drawing and machine design." }
];

const DIGITAL_RESOURCES = {
  ebooks: [
    { id:1, title:"Introduction to Linear Algebra", author:"Gilbert Strang", type:"eBook", size:"12.4 MB", format:"PDF", category:"Mathematics", downloads:2341, icon:"📐" },
    { id:2, title:"Clean Code", author:"Robert C. Martin", type:"eBook", size:"8.2 MB", format:"PDF", category:"CSE", downloads:4521, icon:"💻" },
    { id:3, title:"Computer Networks", author:"Andrew Tanenbaum", type:"eBook", size:"24.1 MB", format:"PDF", category:"CSE", downloads:1892, icon:"🌐" },
    { id:4, title:"Microprocessors & Microcontrollers", author:"A.P. Godse", type:"eBook", size:"16.7 MB", format:"PDF", category:"ECE", downloads:987, icon:"🔌" },
    { id:5, title:"Strength of Materials", author:"R.K. Bansal", type:"eBook", size:"19.3 MB", format:"PDF", category:"Mechanical", downloads:1234, icon:"⚙️" },
    { id:6, title:"Surveying Vol 1", author:"B.C. Punmia", type:"eBook", size:"22.8 MB", format:"PDF", category:"Civil", downloads:765, icon:"🏗️" }
  ],
  journals: [
    { id:1, title:"IEEE Transactions on Neural Networks", publisher:"IEEE", year:2024, access:"Open Access", icon:"🔬" },
    { id:2, title:"Journal of Computer Science & Technology", publisher:"Springer", year:2024, access:"Institutional", icon:"📊" },
    { id:3, title:"International Journal of Engineering", publisher:"Elsevier", year:2023, access:"Open Access", icon:"🔧" },
    { id:4, title:"ACM Computing Surveys", publisher:"ACM", year:2024, access:"Institutional", icon:"📚" }
  ],
  questionPapers: [
    { id:1, title:"VTU B.E. CSE — Dec 2023", sem:"5th Semester", subject:"DBMS", year:2023, icon:"📝" },
    { id:2, title:"VTU B.E. ECE — June 2023", sem:"4th Semester", subject:"Signals & Systems", year:2023, icon:"📝" },
    { id:3, title:"VTU B.E. Mech — Dec 2023", sem:"3rd Semester", subject:"Thermodynamics", year:2023, icon:"📝" },
    { id:4, title:"VTU B.E. CSE — Dec 2022", sem:"6th Semester", subject:"ML & AI", year:2022, icon:"📝" },
    { id:5, title:"VTU B.E. Civil — June 2023", sem:"5th Semester", subject:"Structural Analysis", year:2023, icon:"📝" },
    { id:6, title:"GATE CSE 2023 — Full Paper", sem:"GATE", subject:"Computer Science", year:2023, icon:"📝" }
  ],
  lectureNotes: [
    { id:1, title:"Data Structures — Complete Notes", author:"Prof. Ramesh K.", subject:"DSA", sem:"3rd Sem", size:"5.2 MB", icon:"📖" },
    { id:2, title:"Digital Circuits — Unit 1-5", author:"Prof. Anitha S.", subject:"Digital Electronics", sem:"3rd Sem", size:"3.8 MB", icon:"📖" },
    { id:3, title:"Engineering Maths — Calculus", author:"Prof. Suresh M.", subject:"Mathematics", sem:"1st Sem", size:"4.1 MB", icon:"📖" },
    { id:4, title:"Machine Learning — Comprehensive Notes", author:"Prof. Kavitha R.", subject:"ML", sem:"6th Sem", size:"7.3 MB", icon:"📖" }
  ],
  syllabus: [
    { id:1, title:"B.E. CSE — 2024-25 Scheme", dept:"Computer Science", scheme:"2024", sems:"1–8", size:"1.2 MB", icon:"📋" },
    { id:2, title:"B.E. ECE — 2024-25 Scheme", dept:"Electronics", scheme:"2024", sems:"1–8", size:"1.1 MB", icon:"📋" },
    { id:3, title:"B.E. Mechanical — 2024-25 Scheme", dept:"Mechanical", scheme:"2024", sems:"1–8", size:"1.3 MB", icon:"📋" },
    { id:4, title:"B.E. Civil — 2024-25 Scheme", dept:"Civil", scheme:"2024", sems:"1–8", size:"1.0 MB", icon:"📋" }
  ],
  research: [
    { id:1, title:"AI in Healthcare — A Survey", author:"Dr. Priya R. et al.", year:2024, type:"Research Paper", citations:142, icon:"🧪" },
    { id:2, title:"Deep Learning for Image Recognition", author:"Prof. Kumar A.", year:2023, type:"Research Paper", citations:89, icon:"🧪" },
    { id:3, title:"IoT in Smart Cities", author:"Dept. of ECE, KSIT", year:2024, type:"Technical Report", citations:34, icon:"🏙️" },
    { id:4, title:"Sustainable Construction Materials", author:"Dept. of Civil, KSIT", year:2023, type:"Research Paper", citations:21, icon:"🌱" }
  ]
};

const STUDENT = {
  name: "Arjun Sharma",
  usn: "1KS22CS045",
  dept: "Computer Science & Engineering",
  sem: "5th Semester",
  avatar: "AS",
  memberSince: "Aug 2022",
  borrowedBooks: [
    { id:2, title:"Data Structures & Algorithms", author:"Thomas H. Cormen", dueDate:"2026-05-25", daysLeft:8, fine:0, cover:"https://covers.openlibrary.org/b/id/8408868-L.jpg" },
    { id:10, title:"Database Management Systems", author:"Ramez Elmasri", dueDate:"2026-05-18", daysLeft:1, fine:0, cover:"https://covers.openlibrary.org/b/id/8406786-L.jpg" },
    { id:14, title:"Operating Systems", author:"Abraham Silberschatz", dueDate:"2026-05-10", daysLeft:-7, fine:35, cover:"https://covers.openlibrary.org/b/id/8408952-L.jpg" }
  ],
  readingHistory: [
    { title:"Python Crash Course", author:"Eric Matthes", returnedOn:"2026-04-15", rating:5 },
    { title:"Clean Code", author:"Robert C. Martin", returnedOn:"2026-03-28", rating:4 },
    { title:"Introduction to Algorithms", author:"Thomas Cormen", returnedOn:"2026-03-01", rating:5 },
    { title:"Computer Networks", author:"Tanenbaum", returnedOn:"2026-02-14", rating:3 }
  ],
  stats: { booksRead: 24, hoursSpent: 186, daysActive: 78, streak: 12 }
};

const SEATS = {
  floors: ["Ground Floor", "First Floor", "Second Floor"],
  layout: [
    // Ground Floor: Table-based layout
    [
      { id: 'T1', type: 'rect', label: 'Quiet Zone', seats: [[1,"available"],[2,"occupied"],[3,"available"],[4,"available"]] },
      { id: 'T2', type: 'rect', label: 'Quiet Zone', seats: [[5,"reserved"],[6,"available"],[7,"available"],[8,"occupied"]] },
      { id: 'T3', type: 'rect', label: 'Focus Area', seats: [[9,"occupied"],[10,"available"],[11,"reserved"],[12,"available"]] },
      { id: 'T4', type: 'rect', label: 'Focus Area', seats: [[13,"available"],[14,"occupied"],[15,"available"],[16,"available"]] },
      { id: 'T5', type: 'long', label: 'Group Study', seats: [[17,"occupied"],[18,"available"],[19,"available"],[20,"reserved"],[21,"available"],[22,"occupied"]] },
      { id: 'T6', type: 'long', label: 'Group Study', seats: [[23,"available"],[24,"available"],[25,"available"],[26,"occupied"],[27,"reserved"],[28,"available"]] }
    ],
    // First Floor (Placeholder)
    [],
    // Second Floor (Placeholder)
    []
  ]
};

const ANNOUNCEMENTS = [
  { id:1, title:"Extended Hours During Exams", text:"Library will be open until 8 PM during the exam period (May 20–June 10, 2026).", type:"important", date:"May 15, 2026", icon:"📢" },
  { id:2, title:"New Book Arrivals — 150+ Titles", text:"We've added 150+ new books across all departments. Visit the New Arrivals section to explore.", type:"info", date:"May 12, 2026", icon:"📚" },
  { id:3, title:"Digital Library Access Updated", text:"All students now have access to Springer, IEEE Xplore and Elsevier journals through the Digital Library.", type:"success", date:"May 10, 2026", icon:"🌐" },
  { id:4, title:"Book Fair — May 28, 2026", text:"Annual KSIT Book Fair returns on May 28. Get 30% discount on selected titles.", type:"event", date:"May 8, 2026", icon:"🎉" }
];

const TOP_READERS = [
  { rank:1, name:"Priya Nair", dept:"CSE", booksRead:48, badge:"🥇" },
  { rank:2, name:"Rohit Sharma", dept:"ECE", booksRead:41, badge:"🥈" },
  { rank:3, name:"Ananya Patel", dept:"Civil", booksRead:37, badge:"🥉" },
  { rank:4, name:"Kiran Kumar", dept:"Mechanical", booksRead:34, badge:"🏅" },
  { rank:5, name:"Divya Menon", dept:"CSE", booksRead:31, badge:"🏅" },
  { rank:6, name:"Arjun Sharma", dept:"CSE", booksRead:24, badge:"⭐", isUser:true }
];

const AI_RESPONSES = {
  timings: "📅 The KSIT Library is open **Monday to Saturday, 8:30 AM – 4:00 PM**. During exam periods, extended hours until 8:00 PM apply. The library is closed on Sundays and public holidays.",
  recommend: "📚 Based on popular choices, I'd recommend:\n• **Data Structures & Algorithms** by Cormen (CSE)\n• **Engineering Mathematics** by B.S. Grewal (All branches)\n• **Python Crash Course** by Eric Matthes (beginners)\n\nVisit the Book Explorer for more personalized picks!",
  renewal: "🔄 To renew a book:\n1. Visit the Student Dashboard\n2. Click 'Renew' next to your borrowed book\n3. Books can be renewed up to **2 times**\n4. Renewal not possible if the book has been reserved by another student\n\nFine of ₹5/day applies for overdue books.",
  locate: "🗺️ The library collection is organized by floor:\n• **Ground Floor** — Fiction, Aptitude, Competitive Exams\n• **First Floor** — Engineering & Sciences textbooks\n• **Second Floor** — Research journals, Digital resources, Silent reading zone",
  default: "🤖 I'm **KSIT AI**, your library assistant! I can help you with:\n• Library **timings & rules**\n• **Book recommendations**\n• **Renewal process**\n• **Resource locations**\n\nTry asking: *\"What are the library timings?\"* or *\"Recommend me a DSA book\"*"
};

const FINE_RATE = 5; // ₹5 per day
const BOOK_OF_WEEK = BOOKS[1]; // DSA
const LIBRARIAN_PICKS = [BOOKS[5], BOOKS[12], BOOKS[13]]; // Python, Quant, OS
