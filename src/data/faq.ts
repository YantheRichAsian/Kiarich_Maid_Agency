import type { Lang } from '../i18n';

/**
 * Frequently asked questions — all 29 questions from the Kiarich Q&A sheet
 * (QA中文版). The Chinese text follows the sheet; the English is a translation.
 */
export interface FaqItem {
  q: string;
  a: string[];
  list?: string[];
  /** Shown after the list, e.g. a closing remark. */
  after?: string[];
  tables?: { caption: string; head: string[]; rows: string[][] }[];
  steps?: { title: string; items: string[] };
}
export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

const socsoRows = {
  indonesian: [
    ['RM1,500.00', 'RM25.35', 'RM7.25', 'RM32.60'],
    ['RM1,846.16', 'RM32.35', 'RM9.25', 'RM41.60'],
  ],
  filipino: [
    ['RM2,100.00', 'RM35.85', 'RM10.25', 'RM46.10'],
    ['RM2,424.00', 'RM42.85', 'RM12.25', 'RM55.10'],
  ],
};

const en: FaqGroup[] = [
  {
    id: 'cost',
    title: 'Choosing a maid and costs',
    items: [
      {
        q: 'Which countries do your maids come from?',
        a: ['We provide Filipino maids and Indonesian maids.'],
      },
      {
        q: 'What does the package include?',
        a: [],
        list: ['The first-year work permit', 'Two years of personal accident (PA) insurance'],
      },
      {
        q: 'What is not included in the agency package fee?',
        a: [],
        list: [
          'SOCSO registration',
          'Second-year work permit renewal (about RM1,200)',
          'The maid’s air ticket home',
          'Check Out Memo',
        ],
        after: ['If you apply for a new maid through our company again, the Check Out Memo fee is RM50.'],
      },
      {
        q: 'How much do I need to pay upfront in total?',
        a: [],
        list: [
          'Stage 1: RM3,000 after confirming the biodata',
          'Stage 2: RM5,000 after the EC is obtained',
          'Total: RM8,000',
        ],
        after: ['The remaining balance is paid after the maid arrives in Malaysia.'],
      },
      {
        q: 'Are there any hidden fees or ongoing charges?',
        a: [
          'No — unless the maid has a loan (maid loan). In that case the employer pays it first and then deducts it from the maid’s salary.',
        ],
      },
      {
        q: 'Why are Christian maids more expensive?',
        a: [
          'Christian maids from the NTT Kupang region of Indonesia mostly live in remote rural areas. They also have to travel to the city to apply for a passport, the journey is long, and there are no direct flights to Malaysia, so the overall cost is higher.',
        ],
      },
      {
        q: 'Does hiring a maid require approval from JTK, the Embassy and Immigration?',
        a: ['Yes. Every application must be approved by the relevant authorities.'],
      },
      {
        q: 'What if the maid changes her mind after being confirmed?',
        a: ['You simply choose a new biodata and the application is made again. There is no additional cost.'],
      },
    ],
  },
  {
    id: 'employment',
    title: 'Salary, SOCSO and daily arrangements',
    items: [
      {
        q: 'How should the maid’s salary be paid?',
        a: [
          'After the maid arrives in Malaysia and the first-year work permit is obtained, the employer opens a bank account for her and transfers her salary into it every month.',
        ],
      },
      {
        q: 'Is SOCSO paid once, or every month?',
        a: [
          'SOCSO must be paid every month. The employer registers the maid and starts paying SOCSO contributions from the first day after receiving the permit and the maid from the agency. Payment must be made by the 15th of each month. This is one of the conditions for Immigration to approve the first-year work permit.',
        ],
      },
      {
        q: 'Who is responsible for paying SOCSO?',
        a: ['The employer. The contribution for each salary level, and the online payment steps, are shown below.'],
        tables: [
          {
            caption: 'Indonesian maid — monthly salary of RM1,500 / RM1,846.16',
            head: ['Monthly salary', 'Employer’s share', 'Employee’s share', 'Total contribution'],
            rows: socsoRows.indonesian,
          },
          {
            caption: 'Filipino maid — monthly salary of RM2,100 / RM2,424',
            head: ['Monthly salary', 'Employer’s share', 'Employee’s share', 'Total contribution'],
            rows: socsoRows.filipino,
          },
        ],
        steps: {
          title: 'Steps to pay SOCSO for your maid online',
          items: [
            'Log in to the system and go to My Sites.',
            'Select Contribution – SOCSO only, new submission.',
            'Select the month (for example, when paying on 15/2/24, select 01/2024).',
            'Click Action.',
            'Key in the maid’s salary amount.',
            'Click Submit.',
            'Make the payment online.',
            'Download the receipt (slip) and keep it safely.',
          ],
        },
      },
      {
        q: 'Does the maid have a rest day?',
        a: [
          'Yes. The maid has one rest day every week. If the employer asks her to work on that day, extra pay can be given in place of the day off.',
        ],
      },
      {
        q: 'Can the maid use a mobile phone?',
        a: [
          'Filipino maids may use a mobile phone after working hours.',
          'Indonesian maids may not have their own mobile phone. They may use the employer’s phone twice a month, for 30 minutes each time.',
        ],
      },
      {
        q: 'Who keeps the maid’s passport?',
        a: [
          'According to the contract, the passport should be kept by the maid herself. However, we suggest that the employer has the maid sign a declaration agreeing for the employer to keep it safely on her behalf.',
        ],
      },
      {
        q: 'Who pays the maid’s medical expenses?',
        a: [
          'The employer pays for general medical expenses such as fever, sore throat and other minor illnesses. In the event of a serious injury, the maid should be sent to hospital and a claim made through SOCSO and insurance.',
        ],
      },
      {
        q: 'Can the maid go home if a family member passes away or is seriously ill?',
        a: [
          'The contract does not specify this. Whether she is allowed to go home depends on the employer’s decision and the level of trust in the maid. We recommend that the maid completes the two-year contract before going home.',
        ],
      },
      {
        q: 'What documents does a Filipino maid need when going home on leave?',
        a: [
          'She must carry a valid work permit and the employment contract, and must also apply for an OEC (Overseas Employment Certificate). The OEC is valid for 60 days.',
        ],
      },
      {
        q: 'What procedure must be completed before a Filipino maid goes home?',
        a: [
          'Whether or not the contract has been completed, the employer must inform the agency. We will arrange a SENA video meeting with an officer of the Philippine Embassy, and she may go home only after the closing procedures are completed. If the maid asks to go home before completing the contract, the final decision remains with the employer.',
        ],
      },
    ],
  },
  {
    id: 'warranty',
    title: 'Warranty and replacement',
    items: [
      {
        q: 'How much does it cost to replace a maid within three months?',
        a: ['Replacement within 1–90 days: RM2,800 + (RM180 if it is a second maid) + the maid’s salary.'],
      },
      {
        q: 'What if the maid’s performance is poor?',
        a: [
          'The company provides counselling and 7 days of retraining. If there is still no improvement — whether the employer asks for a replacement or the maid is unwilling to continue working — the employer pays the replacement fee to receive a new maid.',
        ],
      },
      {
        q: 'Is there a free replacement?',
        a: [
          'Yes. If the maid’s FOMEMA medical result is “Unfit” before the first-year work permit is obtained, the company provides a new candidate free of charge, but the whole application process has to be carried out again.',
        ],
      },
      {
        q: 'Can I get a replacement if the maid is unwilling to continue working during the warranty period?',
        a: ['Yes, but the employer pays the replacement fee.'],
      },
      {
        q: 'What should I do if the maid runs away?',
        a: [
          'The employer must make a police report within 24 hours and inform the sales consultant, and must pay the related fines. If it is still within the warranty period, you may apply to us for a replacement maid, but the replacement fee is payable.',
        ],
      },
      {
        q: 'Can I get a replacement if the maid runs away after the warranty period?',
        a: ['Sorry, replacement is not provided after the warranty period.'],
      },
      {
        q: 'Who should I contact if a problem arises?',
        a: ['Please contact the sales consultant in charge of your case. We provide a free counselling service.'],
      },
    ],
  },
  {
    id: 'renewal',
    title: 'Renewal and the end of the contract',
    items: [
      {
        q: 'Who is responsible for renewing the work permit?',
        a: ['The employer can renew it personally, or appoint our company to handle the renewal.'],
      },
      {
        q: 'Who pays for the return air ticket when the two-year contract ends?',
        a: [
          'The employer pays for the air ticket home and a bonus of one month’s salary. This applies to both Indonesian and Filipino maids.',
        ],
      },
      {
        q: 'Can the contract be renewed after two years?',
        a: ['Yes. The employer only needs to renew the work permit and the employment contract to continue the employment.'],
      },
      {
        q: 'Will the maid get a pay rise?',
        a: ['Yes. After completing the two-year contract, the maid is eligible for a salary adjustment.'],
      },
    ],
  },
];

const zh: FaqGroup[] = [
  {
    id: 'cost',
    title: '挑选女佣与费用',
    items: [
      { q: '你们提供哪一个国家的女佣？', a: ['我们提供菲律宾女佣及印尼女佣。'] },
      { q: '配套包含什么？', a: [], list: ['第一年的工作准证（Permit）', '两年个人意外保险（PA Insurance）'] },
      {
        q: '代理配套费用不包含什么？',
        a: [],
        list: ['SOCSO 注册', '第二年工作准证更新（约 RM1,200）', '女佣回国机票', 'Check Out Memo'],
        after: ['若通过本公司重新申请新女佣，则需支付 RM50 Check Out Memo 费用。'],
      },
      {
        q: '前期总共需要支付多少费用？',
        a: [],
        list: ['第一阶段：确认履历（Biodata）后支付 RM3,000', '第二阶段：获得 EC 后支付 RM5,000', '总计：RM8,000'],
        after: ['剩余尾款待女佣抵达马来西亚后支付。'],
      },
      {
        q: '是否有隐藏费用或持续收费？',
        a: ['没有。除非女佣有贷款（Maid Loan）。这种情况下雇主需先代付，再从女佣薪资中扣除。'],
      },
      {
        q: '为什么基督教女佣比较贵？',
        a: [
          '因为来自印尼 NTT Kupang 地区的基督教女佣大多居住在偏远乡区。此外，办理护照需前往城市，交通时间较长，且前往马来西亚没有直飞航班，因此整体成本较高。',
        ],
      },
      { q: '聘请女佣是否需要获得 JTK、大使馆及移民局批准？', a: ['是的。所有申请都必须经过相关单位批准。'] },
      {
        q: '如果女佣在确认后反悔怎么办？',
        a: ['雇主只需重新选择新的履历资料（Biodata），并重新申请。不会产生额外费用。'],
      },
    ],
  },
  {
    id: 'employment',
    title: '薪水、SOCSO 与日常安排',
    items: [
      {
        q: '女佣薪水应该如何支付？',
        a: ['女佣抵达马来西亚并取得第一年工作准证后，雇主需为女佣开设银行户口，并每月将薪资汇入该户口。'],
      },
      {
        q: 'SOCSO 是一次性缴付还是每月缴付？',
        a: [
          'SOCSO 必须每月缴付。雇主需在从代理公司取得准证并获得女佣后的第一天起开始为女佣注册并缴纳 SOCSO 保费。雇主必须在每月 15 日前完成缴纳。这是移民局审批第一年工作准证的必要条件之一。',
        ],
      },
      {
        q: '谁负责缴付 SOCSO？',
        a: ['雇主负责。以下为不同薪资对应的保费明细表及网银缴纳步骤：'],
        tables: [
          {
            caption: '印尼女佣 — 月薪为 RM1,500 / RM1,846.16 时',
            head: ['女佣月薪', '雇主份额', '员工份额', '总缴付额'],
            rows: socsoRows.indonesian,
          },
          {
            caption: '菲律宾女佣 — 月薪为 RM2,100 / RM2,424 时',
            head: ['女佣月薪', '雇主份额', '员工份额', '总缴付额'],
            rows: socsoRows.filipino,
          },
        ],
        steps: {
          title: '网银缴付步骤',
          items: [
            '登录系统进入 My Sites。',
            '选择 Contribution – SOCSO only new-submission。',
            '选择月份（例如：若在 15/2/24 缴付，月份选择 01/2024）。',
            '点击 Action。',
            '输入女佣薪资额度（Key in salary amount）。',
            '点击 Submit。',
            '进行线上付款（Make payment）。',
            '下载并务必妥善保存收据（Slip）。',
          ],
        },
      },
      { q: '女佣有休息日吗？', a: ['有。女佣每周享有一个休息日。若雇主要求工作，可支付额外薪资代替休假。'] },
      {
        q: '女佣可以使用手机吗？',
        a: ['菲律宾女佣：下班后可使用手机。', '印尼女佣：不可拥有手机。可每月两次使用雇主手机，每次 30 分钟。'],
      },
      {
        q: '谁负责保管女佣护照？',
        a: ['根据合约规定，护照应由女佣自行保管。但我们建议雇主让女佣签署声明书，同意由雇主代为安全保管。'],
      },
      {
        q: '谁负责女佣医疗费用？',
        a: ['雇主需负责女佣一般医疗费用，例如：发烧、喉咙痛及其他轻微疾病。若发生严重受伤，则应送院并申请 SOCSO 及保险理赔。'],
      },
      {
        q: '如果女佣家中有人去世或重病，可以回国吗？',
        a: ['合约并无明确规定。是否允许回国，取决于雇主的决定及对女佣的信任程度。但我们建议女佣完成两年合约后再回国。'],
      },
      {
        q: '菲律宾女佣回国度假需要携带什么文件？',
        a: ['必须携带有效工作准证、雇佣合约，同时必须办理 OEC（Overseas Employment Certificate）。OEC 有效期为 60 天。'],
      },
      {
        q: '菲律宾女佣回国前需要办理什么手续？',
        a: [
          '无论是否完成合约，雇主都必须通知代理公司。公司将安排与菲律宾大使馆官员进行 SENA 视讯会议，完成相关结案程序后才可回国。若女佣未完成合约便要求回国，最终决定权仍在雇主手中。',
        ],
      },
    ],
  },
  {
    id: 'warranty',
    title: '保固与更换女佣',
    items: [
      {
        q: '三个月内更换女佣的费用是多少？',
        a: ['1–90 天内更换女佣费用：RM2,800 +（RM180 如果第二位女佣）+ 女佣薪资。'],
      },
      {
        q: '如果女佣表现不佳怎么办？',
        a: [
          '公司将提供辅导（Counselling）及 7 天再培训（Retraining）。若仍无法改善，无论是雇主要求更换或女佣不愿继续工作，雇主需支付更换费用以获得新女佣。',
        ],
      },
      {
        q: '有免费更换女佣吗？',
        a: ['有。若女佣在取得第一年工作准证前，FOMEMA 体检结果不合格（Unfit），公司将免费提供新候选人，但整个申请程序需重新进行。'],
      },
      { q: '若保固期内女佣不愿继续工作，可以更换吗？', a: ['可以。但雇主需支付更换费用。'] },
      {
        q: '如果女佣逃跑怎么办？',
        a: ['雇主必须在 24 小时内报警，并通知销售顾问，同时需缴付相关罚款。若仍在保固期内，可向本公司申请更换女佣，但需支付更换费用。'],
      },
      { q: '如果保固期后女佣逃跑，可以更换吗？', a: ['抱歉，不提供更换服务。'] },
      { q: '如果发生问题应该联络谁？', a: ['请联络负责的销售顾问（Sales Consultant）。本公司提供免费辅导服务。'] },
    ],
  },
  {
    id: 'renewal',
    title: '更新准证与合约期满',
    items: [
      { q: '谁负责更新工作准证？', a: ['雇主可以自行更新，或委托本公司代办更新服务。'] },
      {
        q: '两年合约结束后，谁负责回程机票？',
        a: ['雇主必须负责回国机票及一个月花红（Bonus）。适用于印尼及菲律宾女佣。'],
      },
      { q: '两年后可以续约吗？', a: ['可以。雇主只需更新工作准证与雇佣合约，即可继续聘用。'] },
      { q: '女佣会加薪吗？', a: ['会。完成两年合约后，女佣有资格获得薪资调整。'] },
    ],
  },
];

export const faq: Record<Lang, FaqGroup[]> = { en, zh };

/** Plain-text answer, used for structured data. */
export function faqAnswerText(item: FaqItem): string {
  return [...item.a, ...(item.list ?? []), ...(item.after ?? []), ...(item.steps ? [item.steps.title, ...item.steps.items] : [])].join(' ');
}
