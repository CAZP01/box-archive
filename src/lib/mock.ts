export type Status = "Available" | "Processing" | "Failed";
export type Role = "mahasiswa" | "dosen" | "admin";

export interface CourseItem {
  id: string;
  code: string;
  name: string;
  lecturer: string;
  room: string;
  schedule: string;
  totalSessions: number;
  availableArchives: number;
  attendanceRate: number;
  enrolledStudents: number;
}

export interface LectureItem {
  id: string;
  courseId: string;
  course: string;
  code: string;
  title: string;
  date: string;
  time: string;
  room: string;
  lecturer: string;
  status: Status;
  pipelineStage: "Selesai" | "Transkrip Whisper" | "Ringkasan Gemini" | "Gagal Audio";
  present: boolean;
  summary: string[];
  qa: string[];
  tasks: string[];
  transcript: string;
}

export interface RoomItem {
  id: string;
  name: string;
  building: string;
  active: boolean;
  lecturerDetected: boolean;
  lecturerName: string;
  recording: boolean;
  lecture: string;
  sessionTime: string;
  devices: {
    ac: boolean;
    lampu: boolean;
    proyektor: boolean;
  };
}

export const courses: CourseItem[] = [
  {
    id: "C-IF3101",
    code: "IF3101",
    name: "Pemrograman Web",
    lecturer: "Dr. Siti Aminah",
    room: "Ruang 301",
    schedule: "Senin, 08:00 - 10:30",
    totalSessions: 10,
    availableArchives: 9,
    attendanceRate: 100,
    enrolledStudents: 42,
  },
  {
    id: "C-IF3203",
    code: "IF3203",
    name: "Basis Data Lanjut",
    lecturer: "Ir. Budi Hartono",
    room: "Ruang 302",
    schedule: "Selasa, 10:30 - 13:00",
    totalSessions: 8,
    availableArchives: 7,
    attendanceRate: 88,
    enrolledStudents: 38,
  },
  {
    id: "C-IF3305",
    code: "IF3305",
    name: "Kecerdasan Buatan",
    lecturer: "Dr. Rina Wulandari",
    room: "Ruang 301",
    schedule: "Rabu, 13:00 - 15:30",
    totalSessions: 9,
    availableArchives: 8,
    attendanceRate: 89,
    enrolledStudents: 45,
  },
  {
    id: "C-IF3107",
    code: "IF3107",
    name: "Jaringan Komputer",
    lecturer: "Agus Setiawan, M.Kom.",
    room: "Ruang 303",
    schedule: "Kamis, 08:00 - 10:30",
    totalSessions: 7,
    availableArchives: 6,
    attendanceRate: 86,
    enrolledStudents: 40,
  },
];

export const lectures: LectureItem[] = [
  {
    id: "L-101",
    courseId: "C-IF3101",
    course: "Pemrograman Web",
    code: "IF3101",
    title: "REST API dengan FastAPI",
    date: "3 Des 2026",
    time: "08:00 - 10:30",
    room: "Ruang 301",
    lecturer: "Dr. Siti Aminah",
    status: "Available",
    pipelineStage: "Selesai",
    present: true,
    summary: [
      "REST memakai metode HTTP (GET, POST, PUT, PATCH, DELETE) untuk operasi sumber daya.",
      "FastAPI memvalidasi request dan response secara otomatis melalui skema Pydantic.",
      "Dependency injection mempermudah autentikasi JWT dan pengujian endpoint.",
    ],
    qa: [
      "Apa beda PUT dan PATCH? PUT mengganti seluruh resource, sedangkan PATCH mengubah sebagian field.",
      "Mengapa memakai async def? Untuk operasi I/O non-blocking seperti query database atau pemanggilan API eksternal.",
    ],
    tasks: [
      "Buat 3 endpoint CRUD untuk resource buku beserta validasi Pydantic (deadline 10 Des 2026).",
    ],
    transcript:
      "Selamat pagi semuanya. Hari ini kita membahas perancangan REST API dengan FastAPI. REST memakai metode HTTP seperti GET, POST, PUT, dan DELETE untuk mengelola resource secara konsisten. Di FastAPI, validasi request dilakukan otomatis menggunakan Pydantic sehingga kesalahan tipe data langsung tertangkap sebelum masuk ke logika bisnis.",
  },
  {
    id: "L-102",
    courseId: "C-IF3203",
    course: "Basis Data Lanjut",
    code: "IF3203",
    title: "Indexing dan Query Plan",
    date: "2 Des 2026",
    time: "10:30 - 13:00",
    room: "Ruang 302",
    lecturer: "Ir. Budi Hartono",
    status: "Processing",
    pipelineStage: "Ringkasan Gemini",
    present: true,
    summary: [],
    qa: [],
    tasks: [],
    transcript: "",
  },
  {
    id: "L-103",
    courseId: "C-IF3305",
    course: "Kecerdasan Buatan",
    code: "IF3305",
    title: "Retrieval-Augmented Generation",
    date: "1 Des 2026",
    time: "13:00 - 15:30",
    room: "Ruang 301",
    lecturer: "Dr. Rina Wulandari",
    status: "Available",
    pipelineStage: "Selesai",
    present: false,
    summary: [
      "RAG menggabungkan pencarian konteks dari vector store dengan generasi jawaban LLM.",
      "Strategi chunking dan overlap menentukan relevansi konteks yang diambil.",
      "Sistem wajib menandai jawaban di luar konteks jika tidak ditemukan bukti pada dokumen.",
    ],
    qa: [
      "Kapan memakai RAG dibanding fine-tuning? Saat jawaban harus merujuk pada dokumen terbaru dan terverifikasi.",
    ],
    tasks: [
      "Rangkum satu paper tentang evaluasi RAG (maksimal 2 halaman, deadline 8 Des 2026).",
    ],
    transcript:
      "Hari ini kita membahas Retrieval-Augmented Generation atau RAG. Model bahasa besar memiliki batas pengetahuan dan berisiko berhalusinasi, sehingga kita menyisipkan potongan konteks hasil pencarian semantik dari transkrip perkuliahan sebelum model menyusun jawaban.",
  },
  {
    id: "L-104",
    courseId: "C-IF3107",
    course: "Jaringan Komputer",
    code: "IF3107",
    title: "Routing Dinamis OSPF",
    date: "28 Nov 2026",
    time: "08:00 - 10:30",
    room: "Ruang 303",
    lecturer: "Agus Setiawan, M.Kom.",
    status: "Failed",
    pipelineStage: "Gagal Audio",
    present: true,
    summary: [],
    qa: [],
    tasks: [],
    transcript: "",
  },
  {
    id: "L-105",
    courseId: "C-IF3101",
    course: "Pemrograman Web",
    code: "IF3101",
    title: "Autentikasi JWT pada Ekosistem SuperApp",
    date: "26 Nov 2026",
    time: "08:00 - 10:30",
    room: "Ruang 301",
    lecturer: "Dr. Siti Aminah",
    status: "Available",
    pipelineStage: "Selesai",
    present: true,
    summary: [
      "JWT terdiri atas Header, Payload (claims seperti sub, role, exp), dan Signature.",
      "Single Sign-On SuperApp menerbitkan token yang diverifikasi oleh setiap layanan mikro.",
    ],
    qa: [
      "Apakah payload JWT terenkripsi? Tidak secara bawaan, payload hanya di-encode Base64Url sehingga data sensitif tidak boleh disimpan di dalamnya.",
    ],
    tasks: [
      "Implementasikan middleware verifikasi role berbasis claim JWT pada endpoint FastAPI.",
    ],
    transcript:
      "Pada pertemuan ini kita membedah struktur JSON Web Token atau JWT. Dalam ekosistem SuperApp kampus, portal utama menerbitkan token bertanda tangan digital yang berisi identitas pengguna dan perannya, seperti mahasiswa, dosen, atau admin.",
  },
];

export const adaptive = {
  advanced_recommendation: [
    {
      title: "Menerapkan Async Dependency di FastAPI",
      desc: "Materi pengayaan bagi mahasiswa yang hadir untuk mengoptimalkan performa endpoint.",
      link: "/mahasiswa/chatbot/L-101",
    },
    {
      title: "Pattern Rate Limiting & Caching API",
      desc: "Studi kasus menjaga stabilitas backend saat trafik portal SuperApp meningkat.",
      link: "/mahasiswa/arsip/L-105",
    },
  ],
  foundational_support: [
    {
      title: "Dasar HTTP Methods dan Struktur JSON",
      desc: "Materi pengantar ringkas untuk mengejar konsep inti sesi yang terlewat.",
      link: "/mahasiswa/chatbot/L-101",
    },
    {
      title: "Pengenalan Skema Validasi Data",
      desc: "Panduan langkah demi langkah memahami request body dan status code.",
      link: "/mahasiswa/arsip/L-101",
    },
  ],
};

export const rooms: RoomItem[] = [
  {
    id: "R-301",
    name: "Ruang 301",
    building: "Gedung Kuliah Bersama Lt. 3",
    active: true,
    lecturerDetected: true,
    lecturerName: "Dr. Siti Aminah",
    recording: true,
    lecture: "L-101",
    sessionTime: "08:00 - 10:30",
    devices: { ac: true, lampu: true, proyektor: true },
  },
  {
    id: "R-302",
    name: "Ruang 302",
    building: "Gedung Kuliah Bersama Lt. 3",
    active: true,
    lecturerDetected: false,
    lecturerName: "Ir. Budi Hartono",
    recording: false,
    lecture: "L-102",
    sessionTime: "10:30 - 13:00",
    devices: { ac: true, lampu: true, proyektor: false },
  },
  {
    id: "R-303",
    name: "Ruang 303",
    building: "Gedung Kuliah Bersama Lt. 3",
    active: false,
    lecturerDetected: false,
    lecturerName: "Belum terjadwal",
    recording: false,
    lecture: "-",
    sessionTime: "-",
    devices: { ac: false, lampu: false, proyektor: false },
  },
];

export interface ScheduleAssignment {
  id: string;
  roomId: string;
  roomName: string;
  courseCode: string;
  courseName: string;
  lecturerName: string;
  day: string;
  time: string;
  iotAccess: boolean;
  recordingAccess: boolean;
}

export const lecturersList = [
  "Dr. Siti Aminah, M.T.",
  "Ir. Budi Hartono",
  "Dr. Rina Wulandari",
  "Agus Setiawan, M.Kom.",
];

export const scheduleAssignments: ScheduleAssignment[] = [
  {
    id: "SCH-01",
    roomId: "R-301",
    roomName: "Ruang 301",
    courseCode: "IF3101",
    courseName: "Pemrograman Web",
    lecturerName: "Dr. Siti Aminah, M.T.",
    day: "Senin",
    time: "08:00 - 10:30",
    iotAccess: true,
    recordingAccess: true,
  },
  {
    id: "SCH-02",
    roomId: "R-302",
    roomName: "Ruang 302",
    courseCode: "IF3203",
    courseName: "Basis Data Lanjut",
    lecturerName: "Ir. Budi Hartono",
    day: "Selasa",
    time: "10:30 - 13:00",
    iotAccess: true,
    recordingAccess: true,
  },
  {
    id: "SCH-03",
    roomId: "R-301",
    roomName: "Ruang 301",
    courseCode: "IF3305",
    courseName: "Kecerdasan Buatan",
    lecturerName: "Dr. Rina Wulandari",
    day: "Rabu",
    time: "13:00 - 15:30",
    iotAccess: true,
    recordingAccess: true,
  },
  {
    id: "SCH-04",
    roomId: "R-303",
    roomName: "Ruang 303",
    courseCode: "IF3107",
    courseName: "Jaringan Komputer",
    lecturerName: "Agus Setiawan, M.Kom.",
    day: "Kamis",
    time: "08:00 - 10:30",
    iotAccess: false,
    recordingAccess: true,
  },
];

export const deviceLogs = [
  { id: "LOG-01", time: "08:02 WIB", room: "Ruang 301", actor: "Otomasi IoT", action: "AC, Lampu, dan Proyektor dinyalakan saat dosen terdeteksi." },
  { id: "LOG-02", time: "08:05 WIB", room: "Ruang 301", actor: "Pipeline Audio", action: "Perekaman sesi L-101 dimulai." },
  { id: "LOG-03", time: "10:28 WIB", room: "Ruang 302", actor: "Admin Kampus", action: "Proyektor Ruang 302 dimatikan untuk jeda antar sesi." },
];
