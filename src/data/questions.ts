import { Question } from "@/types";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: "Ini hari Senin pagi. Apa yang sebenarnya ada di pikiranmu?",
    options: [
      { id: "a", label: "Ada masalah dari hari Jumat yang belum kelar dan bikin penasaran", scores: { detective: 2 } },
      { id: "b", label: "Cek kabar tim dulu sebelum mulai apa pun", scores: { collaborator: 2 } },
      { id: "c", label: "Ada tools baru yang harus aku coba hari ini nggak ya?", scores: { explorer: 2 } },
      { id: "d", label: "Baca ulang roadmap buat lihat apa yang penting minggu ini", scores: { strategist: 2 } },
    ],
  },
  {
    id: 2,
    prompt: "Klien kasih feedback samar: “ada yang kurang pas rasanya.” Kamu...",
    options: [
      { id: "a", label: "Gali detailnya sampai ketemu persis apa yang kurang pas", scores: { detective: 2 } },
      { id: "b", label: "Bayangin beberapa arah yang sama sekali berbeda", scores: { creator: 2 } },
      { id: "c", label: "Coba ubah sesuatu dengan cepat buat lihat apakah membantu", scores: { explorer: 2 } },
      { id: "d", label: "Mundur sejenak dan tanya apakah seluruh rencana perlu ditinjau ulang", scores: { strategist: 2 } },
    ],
  },
  {
    id: 3,
    prompt: "Bagian favoritmu dari sebuah proyek biasanya...",
    options: [
      { id: "a", label: "Menemukan akar penyebab dari masalah yang mengganggu", scores: { detective: 2 } },
      { id: "b", label: "Momen saat ide segar akhirnya klik", scores: { creator: 2 } },
      { id: "c", label: "Melihat tim menemukan caranya bersama-sama", scores: { collaborator: 2 } },
      { id: "d", label: "Melihat bagaimana semua bagian pas dengan tujuan besar", scores: { strategist: 2 } },
    ],
  },
  {
    id: 4,
    prompt: "Saat benar-benar buntu, biasanya kamu...",
    options: [
      { id: "a", label: "Menelusuri lagi langkah-langkahmu sampai ketemu kesalahannya", scores: { detective: 2 } },
      { id: "b", label: "Coba membingkai ulang seluruh masalahnya", scores: { creator: 2 } },
      { id: "c", label: "Minta pendapat kedua dari orang lain", scores: { collaborator: 2 } },
      { id: "d", label: "Coba pendekatan yang benar-benar berbeda, iseng-iseng aja", scores: { explorer: 2 } },
    ],
  },
  {
    id: 5,
    prompt: "Pilih pujian yang paling berarti buat kamu:",
    options: [
      { id: "a", label: "“Kamu berhasil bikin ini jalan.”", scores: { builder: 2 } },
      { id: "b", label: "“Kamu bikin ini jadi kerja tim yang solid.”", scores: { collaborator: 2 } },
      { id: "c", label: "“Kamu nemuin hal yang nggak kita semua tahu.”", scores: { explorer: 2 } },
      { id: "d", label: "“Kamu udah mikir tiga langkah di depan semua orang.”", scores: { strategist: 2 } },
    ],
  },
  {
    id: 6,
    prompt: "Model AI baru baru aja rilis. Apa reaksi spontanmu?",
    options: [
      { id: "a", label: "Lihat apakah dia bisa beneran nyelesain tugas nyata buat kamu", scores: { builder: 2 } },
      { id: "b", label: "Bayangin cara-cara aneh dan seru buat pakai itu", scores: { creator: 2 } },
      { id: "c", label: "Install langsung dan mulai utak-atik", scores: { explorer: 2 } },
      { id: "d", label: "Tunggu review dulu sebelum mutusin apakah worth dicoba", scores: { strategist: 2 } },
    ],
  },
  {
    id: 7,
    prompt: "Saat brainstorming, kamu biasanya jadi yang...",
    options: [
      { id: "a", label: "Bilang “yuk langsung bikin draftnya aja dan lihat hasilnya”", scores: { builder: 2 } },
      { id: "b", label: "Terus lempar ide-ide liar dan nggak terduga", scores: { creator: 2 } },
      { id: "c", label: "Mastiin semua orang didengar suaranya", scores: { collaborator: 2 } },
      { id: "d", label: "Terus ngarahin diskusi balik ke tujuan awal", scores: { strategist: 2 } },
    ],
  },
  {
    id: 8,
    prompt: "Apa yang paling bikin kamu frustrasi di kerjaan?",
    options: [
      { id: "a", label: "Ngobrolin sesuatu berminggu-minggu tanpa pernah dibangun", scores: { builder: 2 } },
      { id: "b", label: "Ngelakuin hal yang sama dengan cara yang sama, terus-menerus", scores: { creator: 2 } },
      { id: "c", label: "Rekan tim yang nggak komunikasi", scores: { collaborator: 2 } },
      { id: "d", label: "Disuruh pakai satu cara doang terus-terusan", scores: { explorer: 2 } },
    ],
  },
  {
    id: 9,
    prompt: "Rekan tim minta tolong. Kamu...",
    options: [
      { id: "a", label: "Langsung turun tangan dan bantu benerin bareng", scores: { builder: 2 } },
      { id: "b", label: "Nanya-nanya sampai paham masalah sebenarnya", scores: { detective: 2 } },
      { id: "c", label: "Tanya dulu gimana perasaan dia soal itu", scores: { collaborator: 2 } },
      { id: "d", label: "Bantu dia lihat gimana ini nyambung ke gambaran besar", scores: { strategist: 2 } },
    ],
  },
  {
    id: 10,
    prompt: "Kalau ditanya “kerjaanmu lagi gimana?”, jawaban paling jujur kamu adalah...",
    options: [
      { id: "a", label: "“Lagi beresin sesuatu, tinggal dikit lagi selesai.”", scores: { builder: 2 } },
      { id: "b", label: "“Masih nyari tahu kenapa satu hal ini bisa jadi masalah.”", scores: { detective: 2 } },
      { id: "c", label: "“Lagi bantuin tim biar semua tetap on track.”", scores: { collaborator: 2 } },
      { id: "d", label: "“Lagi nyoba cara baru buat ngerjain ini.”", scores: { explorer: 2 } },
    ],
  },
  {
    id: 11,
    prompt: "Saat sebuah proyek selesai, apa yang bikin kamu bangga saat menengok ke belakang?",
    options: [
      { id: "a", label: "Sesuatu yang nyata, udah dirilis, dan berfungsi", scores: { builder: 2 } },
      { id: "b", label: "Masalah yang akhirnya berhasil kamu pecahkan", scores: { detective: 2 } },
      { id: "c", label: "Ide yang ternyata hasilnya lebih baik dari perkiraan", scores: { creator: 2 } },
      { id: "d", label: "Rencana yang beneran berjalan sesuai harapan", scores: { strategist: 2 } },
    ],
  },
  {
    id: 12,
    prompt: "Ada yang bilang “kita emang selalu begini caranya.” Kamu mikir...",
    options: [
      { id: "a", label: "“Oke, tapi ini masih efektif nggak sih?”", scores: { builder: 2 } },
      { id: "b", label: "“Ada yang pernah cek apa itu masih benar sekarang?”", scores: { detective: 2 } },
      { id: "c", label: "“Gimana kalau kita coba sesuatu yang beda banget?”", scores: { creator: 2 } },
      { id: "d", label: "“Asik, makin banyak alasan buat coba yang baru.”", scores: { explorer: 2 } },
    ],
  },
];
