export type Block =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "points"; items: { term: string; text: string }[] }
  | { type: "examples"; items: { label: string; text: string }[] };

export interface LessonContent {
  blocks: Block[];
  practice: string;
  quiz: { question: string; options: string[]; answer: number; why: string };
}

export interface Lesson {
  slug: string;
  title: string;
  minutes: number;
  /** In tugrug. Missing for free lessons. The payment server charges this same number. */
  price?: number;
  /** Missing until the lesson is open to read. Never put paid text here: it ships to the browser. */
  content?: LessonContent;
}

export interface Course {
  slug: string;
  title: string;
  line: string;
  description: string;
  free: boolean;
  lessons: Lesson[];
}

export const courses: Course[] = [
  {
    slug: "ehlel",
    title: "AI-ийн эхлэл",
    line: "Үнэгүй, 3 хичээл",
    description:
      "AI гэж юу болох, түүнээс яаж асуух, хариултад нь хэзээ итгэж болохыг мэдэж авна. Урьдчилсан мэдлэг хэрэггүй.",
    free: true,
    lessons: [
      {
        slug: "ai-gej-yu-ve",
        title: "AI гэж юу вэ?",
        minutes: 6,
        content: {
          blocks: [
            { type: "text", text: "ChatGPT, Claude, Gemini зэрэг AI туслахууд асар их текстээс хэлний зүй тогтлыг сурсан программ юм. Та асуулт бичихэд тэр тохирох үгсийг дараалуулан таамаглаж, хариулт бүтээдэг." },
            { type: "text", text: "Тиймээс AI бичих, тайлбарлах, орчуулах, санаа гаргахдаа сайн. Харин бүх зүйлийг мэддэг ном биш учраас заримдаа буруу зүйлийг итгэлтэй хэлдэг." },
            { type: "heading", text: "Юунд ашиглах вэ?" },
            { type: "examples", items: [
              { label: "Сайн тохирох ажил", text: "Имэйлийн ноорог бичих, урт текст товчлох, ойлгоогүй сэдвээ энгийнээр тайлбарлуулах." },
              { label: "Болгоомжтой байх ажил", text: "Эрүүл мэнд, хууль, мөнгөтэй холбоотой шийдвэр. Эдгээрийг мэргэжлийн хүнээс заавал лавлаарай." },
            ] },
          ],
          practice: "Энэ долоо хоногт хийх ажлуудаасаа AI-аар туслуулж болох гурвыг бич.",
          quiz: {
            question: "AI туслах яагаад заримдаа буруу хариулдаг вэ?",
            options: ["Хариултаа зүй тогтлоор таамаглаж бүтээдэг учраас", "Интернэт удаан байгаа учраас", "Монгол хэл огт мэдэхгүй учраас"],
            answer: 0,
            why: "AI бичсэн зүйл бүрээ үнэн эсэхийг шалгадаггүй, тохирох үгсийг таамаглан бүтээдэг.",
          },
        },
      },
      {
        slug: "sain-asuult",
        title: "Сайн асуулт бичих",
        minutes: 8,
        content: {
          blocks: [
            { type: "text", text: "AI таны толгойд байгааг мэдэхгүй. Юу хэрэгтэйгээ тодорхой бичих тусам хариулт нь ашигтай болно. AI-д бичиж өгдөг зааврыг промпт гэдэг." },
            { type: "heading", text: "Дөрвөн зүйлийг хэл" },
            { type: "points", items: [
              { term: "Даалгавар", text: "Яг юу хийлгэх вэ." },
              { term: "Хэнд", text: "Хэн унших вэ." },
              { term: "Мэдээлэл", text: "Заавал орох баримт." },
              { term: "Хэлбэр", text: "Урт, өнгө аяс, бүтэц." },
            ] },
            { type: "examples", items: [
              { label: "Ерөнхий", text: "Чөлөө авах имэйл бич." },
              { label: "Тодорхой", text: "Захиралдаа 3 сарын 14-нд нэг өдрийн чөлөө хүссэн имэйл бич. Шалтгаан: хүүхдийн эмчийн үзлэг. Ажлыг минь Сараа хариуцна. Эелдэг, 5 өгүүлбэрт багтаа." },
            ] },
          ],
          practice: "Дөрвөн зүйлийг оруулж өөрийн промптоо бич. Дараа нь хуулж аваад AI туслахдаа өгч үзээрэй.",
          quiz: {
            question: "Аль нь илүү сайн промпт вэ?",
            options: ["Аяллын төлөвлөгөө гарга", "Хөвсгөлд 2 хүүхэдтэй гэр бүл 4 хоног аялах төлөвлөгөөг өдөр өдрөөр нь гарга", "Хамгийн гоё аяллын төлөвлөгөөг маш сайн гарга"],
            answer: 1,
            why: "Газар, хүмүүс, хугацаа, хэлбэрийг хэлсэн учраас AI таамаглах зүйл бага үлдэнэ.",
          },
        },
      },
      {
        slug: "hariultiig-shalgah",
        title: "Хариултыг шалгах",
        minutes: 7,
        content: {
          blocks: [
            { type: "text", text: "AI-ийн хариулт цэгцтэй, итгэлтэй сонсогддог. Гэхдээ сайхан бичигдсэн нь үнэн гэсэн үг биш." },
            { type: "heading", text: "Гурван алхмаар шалга" },
            { type: "points", items: [
              { term: "Баримтыг ол", text: "Тоо, огноо, нэр, хуулийн заалтыг тэмдэглэ." },
              { term: "Эх сурвалжаас хар", text: "Албан ёсны сайт эсвэл баримттай тулга." },
              { term: "Дахин асуу", text: "Аль хэсэгтээ эргэлзэж байгааг AI-аас асуу. Энэ нь эх сурвалж шалгахыг орлохгүй." },
            ] },
            { type: "heading", text: "Нууцаа бүү өг" },
            { type: "text", text: "Нууц үг, регистрийн дугаар, картын мэдээлэл, бусдын хувийн мэдээллийг AI-д бүү бичээрэй." },
          ],
          practice: "Өөрийн мэддэг сэдвээр AI-аас асуу. Хариултаас шалгах шаардлагатай хоёр баримтыг бич.",
          quiz: {
            question: "AI танд хуулийн заалтын дугаар хэлж өглөө. Юу хийх вэ?",
            options: ["Шууд ашиглана", "AI-аас «үнэн үү?» гэж асуугаад болно", "Хуулийн албан ёсны эх бичвэрээс шалгана"],
            answer: 2,
            why: "Баримтыг зөвхөн найдвартай эх сурвалжаас шалгаж баталгаажуулна.",
          },
        },
      },
    ],
  },
  {
    slug: "ajil",
    title: "AI-г ажилдаа ашиглах",
    line: "Удахгүй, 5 хичээл",
    description:
      "Өдөр бүр цаг авдаг бичиг, хүснэгт, тайлангийн ажлаа хөнгөлнө. Курсийн төгсгөлд өөрийн бэлэн промптын сантай болно.",
    free: false,
    lessons: [
      { slug: "imeil", title: "Имэйл, албан бичиг", minutes: 12, price: 25_000 },
      { slug: "tovchloh", title: "Урт текст товчлох", minutes: 10, price: 20_000 },
      { slug: "excel", title: "Excel-ийн томьёо бичүүлэх", minutes: 15, price: 50_000 },
      { slug: "hural", title: "Хурлын тэмдэглэл, төлөвлөгөө", minutes: 12, price: 30_000 },
      { slug: "promptiin-san", title: "Өөрийн промптын сан", minutes: 14, price: 35_000 },
    ],
  },
  {
    slug: "kontent",
    title: "AI-аар контент бүтээх",
    line: "Удахгүй, 5 хичээл",
    description:
      "Пост, зураг, богино видеоны санаанаас нийтлэхэд бэлэн материал хүртэл ажиллана. Жижиг бизнес, контент хийдэг хүнд тохирно.",
    free: false,
    lessons: [
      { slug: "sanaa", title: "Контентын санаа гаргах", minutes: 10, price: 20_000 },
      { slug: "hev-mayag", title: "Өөрийн хэв маягаар бичүүлэх", minutes: 14, price: 30_000 },
      { slug: "zurag", title: "Зургийн промпт бичих", minutes: 15, price: 40_000 },
      { slug: "buteegdehuun", title: "Бүтээгдэхүүний зураг", minutes: 15, price: 50_000 },
      { slug: "video", title: "Видеоны зохиол, зурагт төлөвлөгөө", minutes: 16, price: 45_000 },
    ],
  },
];

export const tugrug = (amount: number) => `${amount.toLocaleString("en-US")}₮`;

export const findCourse = (slug: string) =>
  courses.find((course) => course.slug === slug);

export const firstLesson = `/courses/${courses[0].slug}/${courses[0].lessons[0].slug}`;
