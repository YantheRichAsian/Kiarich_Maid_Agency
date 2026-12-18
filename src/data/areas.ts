import type { Lang } from '../i18n';

/**
 * Service-area landing pages. Kiarich has one office, in Muar; other areas are
 * served from it, with maid selection and interviews done over WhatsApp and
 * online video. Keep this copy factual — do not add branch addresses here
 * unless a branch really exists.
 */
export interface Area {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  body: string[];
}

const en: Area[] = [
  {
    slug: 'maid-agency-muar',
    name: 'Muar',
    title: 'Maid Agency in Muar',
    subtitle: 'Kiarich’s home town — visit our office at Pusat Perniagaan Kenanga.',
    metaTitle: 'Maid Agency in Muar, Johor — Indonesian & Filipino Maids',
    metaDescription:
      'Kiarich Maid Agency is based in Muar, Johor and has been matching families with Indonesian and Filipino maids since 2002. See package prices, warranty terms and how to hire.',
    heading: 'A Muar maid agency since 2002',
    body: [
      'Agensi Pekerjaan Kiarich Sdn Bhd was incorporated in 2002 and our office is at 27, Jalan Perniagaan, Pusat Perniagaan Kenanga, 84000 Muar. Families in Muar can walk in to talk through their needs, look at maid profiles and hand over documents in person.',
      'We arrange Indonesian and Filipino maids for housekeeping, child care and elderly care. Our team prepares the paperwork for the Labour Department (JTK), Immigration and the Embassy, and stays in touch after the maid arrives — with counselling, retraining and replacement within the warranty period if it is needed.',
    ],
  },
  {
    slug: 'maid-agency-batu-pahat',
    name: 'Batu Pahat',
    title: 'Maid Agency for Batu Pahat',
    subtitle: 'Hire an Indonesian or Filipino maid in Batu Pahat through our Muar office.',
    metaTitle: 'Maid Agency for Batu Pahat — Indonesian & Filipino Maids',
    metaDescription:
      'Families in Batu Pahat can hire an Indonesian or Filipino maid through Kiarich Maid Agency in Muar. Maid selection and interviews are done over WhatsApp and online video.',
    heading: 'Serving Batu Pahat families from Muar',
    body: [
      'Kiarich’s office is in Muar, and we serve families in Batu Pahat from there. Maid profiles are sent to you on WhatsApp, with interview videos, and a personal online interview can be arranged, so you can choose your maid without leaving home.',
      'Once you confirm, we guide you through the document checklist and manage the submissions to the Labour Department (JTK), Immigration and the Embassy. You are welcome to visit our Muar office at any stage, and our consultants remain your contact after the maid starts work.',
    ],
  },
  {
    slug: 'maid-agency-johor',
    name: 'Johor',
    title: 'Maid Agency in Johor',
    subtitle: 'A Johor-based agency helping families hire with all-inclusive packages and warranty terms.',
    metaTitle: 'Maid Agency in Johor — Indonesian & Filipino Maids',
    metaDescription:
      'Kiarich Maid Agency is a Johor maid agency based in Muar, established in 2002. Indonesian and Filipino maids for housekeeping, child care and elderly care, with all-inclusive packages.',
    heading: 'A Johor agency with more than 20 years of experience',
    body: [
      'Kiarich is a Johor company: Agensi Pekerjaan Kiarich Sdn Bhd was incorporated in 2002 and is based in Muar. We help families across Johor hire Indonesian and Filipino maids for housekeeping, child care and elderly care.',
      'You do not need to live near our office to start. Maid profiles and interview videos are sent by WhatsApp, online interviews can be arranged, and we handle the approvals from the Labour Department (JTK), Immigration and the Embassy. The whole process usually takes about 2–3 months, depending on government approval timelines.',
    ],
  },
  {
    slug: 'maid-agency-melaka',
    name: 'Melaka',
    title: 'Maid Agency for Melaka',
    subtitle: 'Hire an Indonesian or Filipino maid in Melaka through our Muar office.',
    metaTitle: 'Maid Agency for Melaka — Indonesian & Filipino Maids',
    metaDescription:
      'Families in Melaka can hire an Indonesian or Filipino maid through Kiarich Maid Agency in neighbouring Muar, Johor. Selection and interviews are done over WhatsApp and online video.',
    heading: 'Serving Melaka families from neighbouring Muar',
    body: [
      'Kiarich’s office is in Muar, Johor, next door to Melaka, and we serve Melaka families from there. Maid profiles and interview videos are sent to you on WhatsApp, and a personal online interview can be arranged before you decide.',
      'After you confirm, we take you through the document checklist and manage the submissions to the Labour Department (JTK), Immigration and the Embassy. Our consultants stay in touch after the maid arrives, and you are welcome to visit our Muar office whenever you prefer to meet in person.',
    ],
  },
];

const zh: Area[] = [
  {
    slug: 'maid-agency-muar',
    name: '麻坡',
    title: '麻坡女佣中介',
    subtitle: 'Kiarich 的所在地 — 欢迎到 Pusat Perniagaan Kenanga 办公室了解详情。',
    metaTitle: '麻坡女佣中介｜印尼与菲律宾女佣',
    metaDescription:
      'Kiarich 女佣中介位于柔佛麻坡，自2002年起为家庭配对印尼与菲律宾女佣。查看配套价格、保障条款与聘请流程。',
    heading: '2002 年成立的麻坡女佣中介',
    body: [
      'Agensi Pekerjaan Kiarich Sdn Bhd 于 2002 年注册成立，办公室位于 27, Jalan Perniagaan, Pusat Perniagaan Kenanga, 84000 Muar。麻坡的家庭可以直接到办公室，当面说明需求、查看女佣资料并提交文件。',
      '我们提供印尼与菲律宾女佣，负责家务、看护小孩与照顾老人。团队会为您准备呈交劳工局（JTK）、移民局与大使馆的文件，女佣抵达后也持续跟进 — 包括辅导、重新培训，以及在保障期内按需要更换女佣。',
    ],
  },
  {
    slug: 'maid-agency-batu-pahat',
    name: '峇株巴辖',
    title: '峇株巴辖女佣中介服务',
    subtitle: '通过我们的麻坡办公室，在峇株巴辖聘请印尼或菲律宾女佣。',
    metaTitle: '峇株巴辖女佣中介服务｜印尼与菲律宾女佣',
    metaDescription:
      '峇株巴辖的家庭可通过麻坡的 Kiarich 女佣中介聘请印尼或菲律宾女佣，挑选与面试都可通过 WhatsApp 与线上视频完成。',
    heading: '由麻坡办公室服务峇株巴辖的家庭',
    body: [
      'Kiarich 的办公室设在麻坡，并由这里为峇株巴辖的家庭提供服务。我们会通过 WhatsApp 发送女佣资料与面试视频，也可以安排线上一对一面试，让您不必出门就能挑选合适的女佣。',
      '确认人选后，我们会按文件清单协助您准备资料，并负责向劳工局（JTK）、移民局与大使馆呈交申请。任何阶段都欢迎您到麻坡办公室面谈；女佣开始工作后，顾问也会继续为您跟进。',
    ],
  },
  {
    slug: 'maid-agency-johor',
    name: '柔佛',
    title: '柔佛女佣中介',
    subtitle: '扎根柔佛的女佣中介，配套全包，保障条款清楚透明。',
    metaTitle: '柔佛女佣中介｜印尼与菲律宾女佣',
    metaDescription:
      'Kiarich 女佣中介是位于麻坡的柔佛女佣中介，成立于2002年，提供印尼与菲律宾女佣，负责家务、看护小孩与照顾老人，配套全包。',
    heading: '超过 20 年经验的柔佛女佣中介',
    body: [
      'Kiarich 是一家柔佛公司：Agensi Pekerjaan Kiarich Sdn Bhd 于 2002 年注册成立，办公室设在麻坡。我们协助柔佛各地的家庭聘请印尼与菲律宾女佣，负责家务、看护小孩与照顾老人。',
      '您不需要住在办公室附近也可以开始申请。女佣资料与面试视频会通过 WhatsApp 发送，也可以安排线上面试；劳工局（JTK）、移民局与大使馆的审批由我们负责办理。整个流程一般需要约 2–3 个月，视政府审批进度而定。',
    ],
  },
  {
    slug: 'maid-agency-melaka',
    name: '马六甲',
    title: '马六甲女佣中介服务',
    subtitle: '通过我们的麻坡办公室，在马六甲聘请印尼或菲律宾女佣。',
    metaTitle: '马六甲女佣中介服务｜印尼与菲律宾女佣',
    metaDescription:
      '马六甲的家庭可通过邻近的柔佛麻坡 Kiarich 女佣中介聘请印尼或菲律宾女佣，挑选与面试都可通过 WhatsApp 与线上视频完成。',
    heading: '由邻近的麻坡为马六甲家庭服务',
    body: [
      'Kiarich 的办公室位于柔佛麻坡，与马六甲相邻，并由这里为马六甲的家庭提供服务。我们会通过 WhatsApp 发送女佣资料与面试视频，在您决定之前也可以安排线上一对一面试。',
      '确认人选后，我们会按文件清单协助您准备资料，并负责向劳工局（JTK）、移民局与大使馆呈交申请。女佣抵达后顾问会继续跟进；如果您希望当面洽谈，也随时欢迎到麻坡办公室。',
    ],
  },
];

export const areas: Record<Lang, Area[]> = { en, zh };
export const areaSlugs = en.map((a) => a.slug);
