import type { Lang } from '../i18n';

/** Employer document checklist. Source: Kiarich "Info Required" sheets. */
export interface DocGroup {
  title: string;
  intro?: string;
  items: string[];
}
export interface DocumentsContent {
  general: DocGroup[];
  purposes: DocGroup[];
  secondMaid: DocGroup;
}

const en: DocumentsContent = {
  general: [
    {
      title: 'Employer and spouse',
      items: [
        'Passport-size photo of the husband and of the wife (individual photos, not a couple photo)',
        'Colour copy of both NRICs, front and back',
        'Colour copy of the marriage certificate',
      ],
    },
    {
      title: 'Proof of income',
      intro: 'Provide the set that matches your situation.',
      items: [
        'Taxpayers: e-Filing and Form BE, with the tax payment receipt or e-Ledger',
        'Non-taxpayers: latest 3 months of payslips, a letter from your employer and your EPF / KWSP statement',
        'Working overseas: latest 3 months of payslips, a letter from your employer and proof of tax paid overseas',
        'Government servants: latest 3 months of payslips and the annual income statement',
      ],
    },
    {
      title: 'Proof of residence',
      items: ['TNB electricity bill (colour copy)', 'SAJ water bill (colour copy)'],
    },
  ],
  purposes: [
    {
      title: 'Child care',
      intro: 'For a household with a child under 15 years old.',
      items: ['Birth certificate of the child'],
    },
    {
      title: 'Elderly care',
      items: [
        'Birth certificate of the employer',
        'Colour copy of the elderly person’s NRIC, front and back',
        'Doctor’s letter from a specialist or government hospital (not required if the elderly person is 80 or above)',
      ],
    },
    {
      title: 'Pregnancy care',
      items: ['Medical letter confirming the pregnancy'],
    },
    {
      title: 'Housekeeping',
      intro: 'Photos of the home:',
      items: [
        'Front of the house, showing the house number',
        'Living room',
        'Bathroom',
        'Kitchen',
        'Street or taman signboard',
      ],
    },
  ],
  secondMaid: {
    title: 'Applying for a second maid',
    items: [
      'Copy of the existing maid’s passport and work permit',
      'Additional levy of RM180',
      'A higher household income is required (see the package page for the figures)',
    ],
  },
};

const zh: DocumentsContent = {
  general: [
    {
      title: '雇主与配偶',
      items: ['夫妻各一张护照尺寸照片（个人照，不可使用合照）', '夫妻双方身份证彩色副本（正反面）', '结婚证书彩色副本'],
    },
    {
      title: '收入证明',
      intro: '请按您的情况准备其中一组文件。',
      items: [
        '有报税者：E-Filing 与 Form BE，连同缴税收据或 E-Ledger',
        '无报税者：最近 3 个月薪水单、雇主信函，以及公积金（EPF / KWSP）结单',
        '在国外工作者：最近 3 个月薪水单、雇主信函，以及国外缴税证明',
        '公务员：最近 3 个月薪水单与年度收入结单',
      ],
    },
    {
      title: '住址证明',
      items: ['国能（TNB）电费单彩色副本', 'SAJ 水费单彩色副本'],
    },
  ],
  purposes: [
    {
      title: '看护小孩',
      intro: '家中需有 15 岁以下的孩子。',
      items: ['孩子的报生纸'],
    },
    {
      title: '照顾老人',
      items: ['雇主的报生纸', '年长者身份证彩色副本（正反面）', '专科或政府医院医生信函（年长者满 80 岁则无需提供）'],
    },
    {
      title: '孕期照顾',
      items: ['证明怀孕的医生信函'],
    },
    {
      title: '家务',
      intro: '住家照片：',
      items: ['屋子正面（需看到门牌号码）', '客厅', '浴室', '厨房', '路牌或花园（Taman）招牌'],
    },
  ],
  secondMaid: {
    title: '申请第二位女佣',
    items: ['现有女佣的护照与准证副本', '额外人头税 RM180', '需符合更高的家庭收入要求（数额请参阅配套页面）'],
  },
};

export const documents: Record<Lang, DocumentsContent> = { en, zh };
