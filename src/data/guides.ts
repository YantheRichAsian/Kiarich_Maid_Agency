import type { Lang } from '../i18n';

/**
 * Guide articles. Every figure here comes from the Kiarich package sheets and
 * Q&A sheet — keep them in step with src/data/packages.ts and src/data/faq.ts.
 */
export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}
export interface Guide {
  slug: string;
  title: string;
  description: string;
  sections: GuideSection[];
}

const en: Guide[] = [
  {
    slug: 'indonesian-vs-filipino-maid',
    title: 'Indonesian vs Filipino Maid: Cost, Salary and Warranty Compared',
    description:
      'A side-by-side comparison of hiring an Indonesian or a Filipino maid in Malaysia through Kiarich: package price, monthly salary, warranty, rest-day pay and employer income requirements.',
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'An Indonesian maid has the lower monthly salary and the longer warranty. A Filipino maid has a higher salary, a single all-inclusive package price and a lower income requirement for the employer. Which one suits you depends on your budget, your household and the language you are comfortable with at home.',
        ],
      },
      {
        heading: 'Side-by-side comparison',
        table: {
          head: ['', 'Indonesian maid', 'Filipino maid'],
          rows: [
            ['Package price', 'RM12,888 + RM3,000 transport (Muslim); RM15,500 + RM5,000 transport (Christian / Catholic)', 'RM14,888, SST and transport included'],
            ['Basic salary', 'RM1,500 per month', 'USD 500 per month (about RM2,100)'],
            ['Warranty', '6 months', '3 months'],
            ['Pay in lieu of rest day', 'RM87.50 per day', 'RM81 per day'],
            ['Employer income, first maid', 'RM84,000 per year', 'RM60,000 per year'],
            ['Employer income, second maid', 'RM144,000 per year', 'RM120,000 per year'],
            ['Mobile phone', 'Employer’s phone, twice a month for 30 minutes', 'Own phone after working hours'],
          ],
        },
      },
      {
        heading: 'What both packages include',
        list: [
          'Document submission',
          'First-year levy',
          'FOMEMA medical examination',
          'Maid visa',
          'Insurance',
          'Air ticket',
          'SST',
        ],
        paragraphs: ['Neither package includes the RM180 levy for a second maid or the second-year permit renewal.'],
      },
      {
        heading: 'Costs to plan for after arrival',
        list: [
          'Monthly salary, paid into the maid’s bank account',
          'Monthly SOCSO contribution',
          'One rest day a week, or pay in lieu',
          'Second-year permit renewal (about RM1,200)',
          'Return air ticket and a one-month bonus when the 2-year contract ends',
        ],
      },
    ],
  },
  {
    slug: 'maid-socso-contribution',
    title: 'SOCSO for Maids: How Much Employers Pay Each Month',
    description:
      'Employers in Malaysia pay SOCSO for their maid every month. See when to pay, when coverage starts and the contribution amounts for common maid salaries.',
    sections: [
      {
        heading: 'Who pays, and when',
        paragraphs: [
          'The employer pays SOCSO for the maid every month. Registration and payment start from the first day after you receive the permit and the maid from the agency, and each month’s payment must be made by the 15th.',
          'SOCSO registration is not part of the maid package. Paying it is also one of the conditions for Immigration to approve the first-year work permit.',
        ],
      },
      {
        heading: 'Monthly contribution by salary',
        table: {
          head: ['Monthly salary', 'Employer', 'Employee', 'Total'],
          rows: [
            ['RM1,500', 'RM25.35', 'RM7.25', 'RM32.60'],
            ['RM1,846.16', 'RM32.35', 'RM9.25', 'RM41.60'],
            ['RM2,100', 'RM35.85', 'RM10.25', 'RM46.10'],
            ['RM2,424', 'RM42.85', 'RM12.25', 'RM55.10'],
          ],
        },
        paragraphs: [
          'The RM1,500 and RM1,846.16 rows are the examples for an Indonesian maid; the RM2,100 and RM2,424 rows are the examples for a Filipino maid.',
        ],
      },
      {
        heading: 'Why it matters',
        paragraphs: [
          'The employer covers minor medical expenses directly. If the maid is seriously ill or injured she is sent to hospital, and the costs are claimed from SOCSO or insurance — which is only possible if the contributions are up to date.',
        ],
      },
      {
        heading: 'How to pay online',
        list: [
          '1. Log in to the system and go to My Sites.',
          '2. Select Contribution – SOCSO only, new submission.',
          '3. Select the month (for example, when paying on 15/2/24, select 01/2024).',
          '4. Click Action.',
          '5. Key in the maid’s salary amount.',
          '6. Click Submit.',
          '7. Make the payment online.',
          '8. Download the receipt (slip) and keep it safely.',
        ],
      },
    ],
  },
  {
    slug: 'what-to-do-if-maid-runs-away',
    title: 'What to Do if Your Maid Runs Away',
    description:
      'The steps an employer in Malaysia should take if a maid runs away, and how replacement works within and after the Kiarich warranty period.',
    sections: [
      {
        heading: 'Act within 24 hours',
        list: [
          'Make a police report within 24 hours.',
          'Inform your Kiarich consultant.',
          'Settle the applicable fines — the employer is responsible for them.',
        ],
      },
      {
        heading: 'Replacement within the warranty period',
        table: {
          head: ['', 'Indonesian maid', 'Filipino maid'],
          rows: [
            ['0–90 days', 'RM2,800 + RM250 Immigration compound + salary for days worked', 'RM2,821 + RM750 Immigration compound + salary for days worked'],
            ['90–180 days', '50% of the agency fee + RM250 Immigration compound + salary for days worked', 'Outside the 3-month warranty'],
          ],
        },
        paragraphs: ['Warranty coverage starts from the day the maid arrives in Malaysia, and the terms follow your signed agreement.'],
      },
      {
        heading: 'After the warranty period',
        paragraphs: [
          'There is no replacement if the maid runs away after the warranty period ends. You would start a new application.',
        ],
      },
      {
        heading: 'Reducing the risk',
        paragraphs: [
          'Most problems are easier to solve early. If your maid seems unhappy or is struggling with the work, contact your consultant — counselling is free, and we can arrange 7 days of retraining before a replacement is considered.',
        ],
      },
    ],
  },
];

const zh: Guide[] = [
  {
    slug: 'indonesian-vs-filipino-maid',
    title: '印尼女佣与菲律宾女佣比较：费用、薪水与保障',
    description: '通过 Kiarich 在马来西亚聘请印尼或菲律宾女佣的并列比较：配套价格、每月薪水、保障期、休息日补贴与雇主收入要求。',
    sections: [
      {
        heading: '简单来说',
        paragraphs: [
          '印尼女佣的月薪较低、保障期较长；菲律宾女佣的月薪较高，但配套是单一全包价格，对雇主的收入要求也较低。哪一种更适合，取决于您的预算、家庭情况，以及在家中习惯使用的语言。',
        ],
      },
      {
        heading: '并列比较',
        table: {
          head: ['', '印尼女佣', '菲律宾女佣'],
          rows: [
            ['配套价格', 'RM12,888 + 交通费 RM3,000（穆斯林）；RM15,500 + 交通费 RM5,000（基督教／天主教）', 'RM14,888，已包含 SST 与交通费'],
            ['基本薪水', '每月 RM1,500', '每月 USD 500（约 RM2,100）'],
            ['保障期', '6 个月', '3 个月'],
            ['休息日补贴', '每天 RM87.50', '每天 RM81'],
            ['雇主收入要求（第一位女佣）', '年收入 RM84,000', '年收入 RM60,000'],
            ['雇主收入要求（第二位女佣）', '年收入 RM144,000', '年收入 RM120,000'],
            ['手机使用', '每月两次使用雇主手机，每次 30 分钟', '下班后可使用自己的手机'],
          ],
        },
      },
      {
        heading: '两种配套都包含',
        list: ['文件呈交', '第一年人头税', 'FOMEMA 体检', '女佣签证', '保险', '机票', 'SST 服务税'],
        paragraphs: ['两种配套都不包含第二位女佣的人头税 RM180，以及第二年准证更新。'],
      },
      {
        heading: '女佣抵达后需要预算的费用',
        list: [
          '每月薪水（转入女佣的银行户口）',
          '每月 SOCSO 缴纳金',
          '每周一天休息日，或休息日补贴',
          '第二年准证更新（约 RM1,200）',
          '两年合约期满时的回国机票与一个月花红',
        ],
      },
    ],
  },
  {
    slug: 'maid-socso-contribution',
    title: '女佣 SOCSO 指南：雇主每月需要缴多少',
    description: '马来西亚雇主必须每月为女佣缴付 SOCSO。了解缴付期限、保障何时生效，以及常见女佣薪水对应的缴纳金额。',
    sections: [
      {
        heading: '由谁缴付？何时缴付？',
        paragraphs: [
          '女佣的 SOCSO 由雇主每月缴付。雇主需在从代理公司取得准证并获得女佣后的第一天起开始注册并缴纳，每月必须在 15 日前完成。',
          'SOCSO 注册并不包含在女佣配套内。缴付 SOCSO 也是移民局审批第一年工作准证的必要条件之一。',
        ],
      },
      {
        heading: '依薪水计算的每月缴纳金',
        table: {
          head: ['每月薪水', '雇主', '雇员', '总额'],
          rows: [
            ['RM1,500', 'RM25.35', 'RM7.25', 'RM32.60'],
            ['RM1,846.16', 'RM32.35', 'RM9.25', 'RM41.60'],
            ['RM2,100', 'RM35.85', 'RM10.25', 'RM46.10'],
            ['RM2,424', 'RM42.85', 'RM12.25', 'RM55.10'],
          ],
        },
        paragraphs: ['RM1,500 与 RM1,846.16 是印尼女佣的例子；RM2,100 与 RM2,424 是菲律宾女佣的例子。'],
      },
      {
        heading: '为什么重要',
        paragraphs: [
          '一般小病的医药费由雇主直接负责。若女佣病情严重或受伤，需要送院治疗，并向 SOCSO 或保险索赔 — 前提是缴纳金没有拖欠。',
        ],
      },
      {
        heading: '网银缴付步骤',
        list: [
          '1. 登录系统进入 My Sites。',
          '2. 选择 Contribution – SOCSO only new-submission。',
          '3. 选择月份（例如：若在 15/2/24 缴付，月份选择 01/2024）。',
          '4. 点击 Action。',
          '5. 输入女佣薪资额度。',
          '6. 点击 Submit。',
          '7. 进行线上付款。',
          '8. 下载并务必妥善保存收据（Slip）。',
        ],
      },
    ],
  },
  {
    slug: 'what-to-do-if-maid-runs-away',
    title: '女佣逃跑了怎么办？',
    description: '马来西亚雇主在女佣逃跑时应采取的步骤，以及 Kiarich 保障期内与保障期后的更换安排。',
    sections: [
      {
        heading: '24 小时内采取行动',
        list: ['在 24 小时内向警方报案。', '通知您的 Kiarich 顾问。', '缴付相关罚款 — 罚款由雇主承担。'],
      },
      {
        heading: '保障期内的更换安排',
        table: {
          head: ['', '印尼女佣', '菲律宾女佣'],
          rows: [
            ['0–90 天', 'RM2,800 + 移民局罚款 RM250 + 按工作天数计算的薪水', 'RM2,821 + 移民局罚款 RM750 + 按工作天数计算的薪水'],
            ['90–180 天', '中介费的 50% + 移民局罚款 RM250 + 按工作天数计算的薪水', '已超出 3 个月保障期'],
          ],
        },
        paragraphs: ['保障期从女佣抵达马来西亚当天开始计算，条款以双方签署的合约为准。'],
      },
      {
        heading: '保障期过后',
        paragraphs: ['保障期结束后女佣逃跑，将不提供更换，需要重新提出申请。'],
      },
      {
        heading: '如何降低风险',
        paragraphs: [
          '大多数问题越早处理越容易解决。如果女佣看起来不开心，或工作上遇到困难，请联系您的顾问 — 辅导是免费的，我们也可以在考虑更换之前安排 7 天重新培训。',
        ],
      },
    ],
  },
];

export const guides: Record<Lang, Guide[]> = { en, zh };
export const guideSlugs = en.map((g) => g.slug);
