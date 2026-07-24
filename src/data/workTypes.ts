import { WorkType } from "@/types";

export const WORK_TYPES: Record<string, WorkType> = {
  builder: {
    id: "builder",
    name: "Si Pembangun",
    emoji: "🛠️",
    tagline: "Mengubah ide jadi sesuatu yang benar-benar berjalan.",
    color: "#4F7CFF",
    colorSoft: "#EAF0FF",
    description:
      "Kamu paling senang kalau tangan udah langsung kerja. Saat yang lain masih debat rencana, kamu udah punya versi kerja duluan. Kamu belajar dari praktik, lebih percaya hasil nyata daripada teori, dan lebih milih ngeluarin sesuatu yang belum sempurna hari ini daripada mempercantik sesuatu yang nggak pernah kelihatan.",
    strengths: [
      "Mengubah ide samar jadi progres nyata dengan cepat",
      "Belajar dari praktik langsung, bukan overthinking",
      "Bisa diandalkan — kalau bilang selesai, ya selesai",
    ],
    growthAreas: [
      "Kadang gerak duluan sebelum rencana benar-benar jelas",
      "Bisa melewatkan dokumentasi karena terburu-buru menyelesaikan",
      "Kadang kurang memperhatikan alasan di balik pekerjaan",
    ],
    aiTips: [
      "Pakai AI buat eksplorasi opsi dulu, bukan cuma buat generate jawaban akhir",
      "Minta AI jelasin alasan di balik sarannya — jangan langsung pakai hasilnya kalau kamu sendiri belum paham",
      "Biarkan AI mengecek edge case yang biasanya pengen kamu lewatin",
    ],
    idealTeammates: ["strategist", "detective"],
    funEnding: "Habitat aslimu: whiteboard kosong yang udah penuh sebelum jam makan siang. 🧱",
  },
  detective: {
    id: "detective",
    name: "Si Detektif",
    emoji: "🔍",
    tagline: "Menemukan akar masalah di balik yang terlihat jelas.",
    color: "#9B5DE5",
    colorSoft: "#F4ECFD",
    description:
      "Kamu nggak gampang percaya penjelasan pertama — kamu gali terus sampai nemu yang sebenarnya. Kamu nyadar hal janggal yang orang lain lewatin gitu aja, dan kamu beneran nggak nyaman kalau harus ngeluarin sesuatu yang belum kamu pahami sepenuhnya. Akar masalah, bukan cuma tambal sulam, itu ciri khasmu di kerjaan.",
    strengths: [
      "Menemukan akar masalah, bukan cuma gejalanya",
      "Nanya pertanyaan yang nggak kepikiran orang lain",
      "Menangkap risiko sejak dini, sebelum jadi masalah besar",
    ],
    growthAreas: [
      "Bisa kelamaan analisis sebelum akhirnya bertindak",
      "Kadang terkesan terlalu kritis terhadap solusi cepat",
      "Kadang perlu belajar menerima 'cukup baik' dan lanjut jalan",
    ],
    aiTips: [
      "Tanya AI 'kenapa' tiga kali sebelum menerima jawaban pertamanya",
      "Pakai AI buat menguji teorimu sendiri, bukan cuma buat mengonfirmasi",
      "Anggap hasil AI sebagai hipotesis yang perlu diverifikasi, bukan keputusan final",
    ],
    idealTeammates: ["builder", "creator"],
    funEnding: "Habitat aslimu: satu obrolan kerja yang isinya 'tunggu, sebenarnya...' 🕵️",
  },
  creator: {
    id: "creator",
    name: "Si Kreator",
    emoji: "🎨",
    tagline: "Selalu punya ide yang belum kepikiran orang lain.",
    color: "#FF6B9D",
    colorSoft: "#FFEEF4",
    description:
      "Otakmu jalan terus dengan 'gimana kalau...'. Kamu membingkai ulang masalah sampai muncul sudut pandang baru, dan lebih milih coba sesuatu yang orisinal daripada ngulang yang udah ada. Halaman kosong bukan hal yang bikin takut — itu justru undangan. Kamu bawa warna dan imajinasi ke pekerjaan yang sebenarnya bisa aja cuma fungsional doang.",
    strengths: [
      "Menghasilkan ide segar saat orang lain buntu",
      "Membawa imajinasi dan selera ke pekerjaan fungsional",
      "Membingkai ulang masalah, bukan cuma menyelesaikannya secara harfiah",
    ],
    growthAreas: [
      "Kadang lebih ngejar hal baru daripada yang sebenarnya dibutuhkan",
      "Bisa kesulitan memilih satu ide dan berkomitmen padanya",
      "Kadang meremehkan usaha buat mengeksekusi ide besar",
    ],
    aiTips: [
      "Pakai AI sebagai partner brainstorming buat memperluas opsi, lalu pilih pakai seleramu sendiri",
      "Minta AI mengkritik idemu layaknya skeptis, bukan cuma memuji",
      "Biarkan AI menangani eksekusi yang repetitif biar kamu bisa fokus ke ide",
    ],
    idealTeammates: ["collaborator", "detective"],
    funEnding: "Habitat aslimu: empat belas ide di kepala dan satu yang paling bagus. 🎨",
  },
  collaborator: {
    id: "collaborator",
    name: "Si Kolaborator",
    emoji: "🤝",
    tagline: "Memastikan tim tetap maju bersama.",
    color: "#6BCB77",
    colorSoft: "#EDFBEF",
    description:
      "Kamu membaca suasana sebelum membaca roadmap. Kamu nyadar kalau ada yang lagi stuck, diam, atau kewalahan — dan kamu langsung bertindak. Buat kamu, solusi terbaik adalah yang bisa didukung seluruh tim, bukan cuma yang paling pintar di atas kertas.",
    strengths: [
      "Membangun kepercayaan dan menjaga komunikasi tetap lancar",
      "Menyadari saat rekan tim butuh dukungan sebelum diminta",
      "Mengubah perbedaan pendapat jadi keselarasan",
    ],
    growthAreas: [
      "Kadang menghindari konflik yang sebenarnya perlu terjadi demi menjaga kedamaian",
      "Bisa memprioritaskan konsensus di atas kecepatan",
      "Kadang mendahulukan kebutuhan tim daripada kebutuhan sendiri",
    ],
    aiTips: [
      "Pakai AI buat draft pesan yang canggung, lalu edit dengan kehangatanmu sendiri",
      "Minta AI merangkum diskusi biar nggak ada yang kelewat",
      "Jangan biarkan AI menggantikan percakapan sesungguhnya — pakai buat persiapan aja",
    ],
    idealTeammates: ["creator", "explorer"],
    funEnding: "Habitat aslimu: rapat yang entah kenapa berakhir dengan semua orang senyum. 🤝",
  },
  explorer: {
    id: "explorer",
    name: "Si Penjelajah",
    emoji: "🚀",
    tagline: "Sudah coba tools baru duluan sebelum orang lain sempat dengar.",
    color: "#FFD93D",
    colorSoft: "#FFF8E1",
    description:
      "Kamu yang duluan coba framework baru, alur kerja baru, model AI baru, sebelum ada yang minta. Rasa penasaran bergerak lebih cepat dari kehati-hatian buat kamu. Rutinitas rasanya kayak sangkar, dan 'kita udah biasa begini' itu semacam tantangan buatmu.",
    strengths: [
      "Membawa tools, tren, dan ide baru ke tim lebih dulu",
      "Cepat beradaptasi saat rencana berubah",
      "Berani coba pendekatan yang belum terbukti",
    ],
    growthAreas: [
      "Bisa loncat ke hal lain sebelum menyelesaikan yang sebelumnya",
      "Kadang meremehkan nilai metode yang terbukti walau terasa membosankan",
      "Kadang butuh struktur lebih biar eksplorasi jadi hasil nyata",
    ],
    aiTips: [
      "Pakai AI buat menjajaki opsi dengan cepat, lalu pelan-pelan sebelum memutuskan",
      "Minta AI merangkum trade-off, bukan cuma nunjukin yang baru",
      "Berpasangan dengan Detektif atau Ahli Strategi biar temuanmu jadi hasil nyata",
    ],
    idealTeammates: ["collaborator", "builder"],
    funEnding: "Habitat aslimu: mencoba cara baru yang bahkan belum sempat dilirik orang lain. 🚀",
  },
  strategist: {
    id: "strategist",
    name: "Sang Ahli Strategi",
    emoji: "📊",
    tagline: "Melihat gambaran besar, bukan cuma langkah berikutnya.",
    color: "#6C63FF",
    colorSoft: "#EEEDFF",
    description:
      "Kamu zoom out saat yang lain lagi fokus micro. Kamu berpikir dalam prioritas, trade-off, dan timeline, dan lebih milih habisin sejam ekstra buat merencanakan daripada seminggu membangun hal yang salah. Orang-orang datang ke kamu saat butuh gambaran yang berantakan jadi masuk akal.",
    strengths: [
      "Melihat prioritas dan trade-off dengan jelas",
      "Merencanakan ke depan biar tim menghindari masalah yang sebenarnya bisa dicegah",
      "Menghubungkan kerja harian dengan tujuan yang lebih besar",
    ],
    growthAreas: [
      "Bisa kebanyakan merencanakan saat seharusnya sudah mulai jalan",
      "Kadang terkesan kurang terlibat di detail sehari-hari",
      "Kadang perlu melonggarkan rencana saat kenyataan berubah",
    ],
    aiTips: [
      "Pakai AI buat menguji roadmap-mu terhadap skenario yang belum kamu pikirkan",
      "Minta AI jadi devil's advocate buat prioritasmu",
      "Biarkan AI menangani hal teknis pelacakan biar kamu fokus ke arah",
    ],
    idealTeammates: ["builder", "detective"],
    funEnding: "Habitat aslimu: satu slide di deck yang selalu di-screenshot semua orang. 📊",
  },
};

export const WORK_TYPES_LIST: WorkType[] = Object.values(WORK_TYPES);
