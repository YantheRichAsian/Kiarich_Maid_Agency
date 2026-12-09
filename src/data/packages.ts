import type { Lang } from '../i18n';

/**
 * Package prices, salary and warranty terms.
 * Source: Kiarich Indonesian / Filipino package sheets. Update the figures
 * here when the package sheets change — every page reads from this file.
 */
export interface PackagePlan {
  id: 'indonesian' | 'filipino';
  name: string;
  warranty: string;
  priceFrom: string;
  prices: { label: string; price: string; note: string }[];
  facts: { label: string; value: string }[];
  included: string[];
  excluded: string[];
  warrantyTerms: { situation: string; terms: string }[];
}

const en: PackagePlan[] = [
  {
    id: 'indonesian',
    name: 'Indonesian Maid Package',
    warranty: '6-month warranty',
    priceFrom: 'RM12,888',
    prices: [
      { label: 'Muslim maid', price: 'RM12,888', note: '+ RM3,000 transport fee' },
      {
        label: 'Christian / Catholic maid',
        price: 'RM15,500',
        note: '+ RM5,000 transport fee (includes one month of salary advance)',
      },
    ],
    facts: [
      { label: 'Basic salary', value: 'RM1,500 per month' },
      { label: 'Rest day', value: 'One day per week, or RM87.50 per day in lieu' },
      { label: 'SOCSO', value: 'Paid monthly by the employer' },
      { label: 'Salary payment', value: 'Bank account opened for the maid; salary transferred monthly' },
      { label: 'Employer income (first maid)', value: 'RM84,000 per year' },
      { label: 'Employer income (second maid)', value: 'RM144,000 per year' },
    ],
    included: [
      'Document submission',
      'First-year levy',
      'FOMEMA medical examination',
      'Maid visa',
      'Insurance',
      'Air ticket',
      'SST',
    ],
    excluded: ['Levy for a second maid (RM180)', 'Second-year permit renewal'],
    warrantyTerms: [
      {
        situation: 'Maid fails the FOMEMA medical examination',
        terms: 'One-to-one replacement with no additional package charge.',
      },
      {
        situation: 'Unsatisfactory performance within 0–90 days',
        terms: 'Replacement for RM2,800 (processing fee and levy), plus the maid’s salary for the days worked.',
      },
      {
        situation: 'Maid runs away within 0–90 days',
        terms: 'Replacement for RM2,800 (processing fee and levy), plus the RM250 Immigration compound and the maid’s salary for the days worked.',
      },
      {
        situation: 'Maid runs away within 90–180 days',
        terms: 'Replacement for 50% of the agency fee, plus the RM250 Immigration compound and the maid’s salary for the days worked.',
      },
    ],
  },
  {
    id: 'filipino',
    name: 'Filipino Maid Package',
    warranty: '3-month warranty',
    priceFrom: 'RM14,888',
    prices: [{ label: 'All-inclusive package', price: 'RM14,888', note: 'SST and transport included' }],
    facts: [
      { label: 'Basic salary', value: 'USD 500 per month (about RM2,100)' },
      { label: 'Rest day', value: 'One day per week, or RM81 per day in lieu' },
      { label: 'SOCSO', value: 'Paid monthly by the employer' },
      { label: 'Salary payment', value: 'Bank account opened for the maid; salary transferred monthly' },
      { label: 'Employer income (first maid)', value: 'RM60,000 per year' },
      { label: 'Employer income (second maid)', value: 'RM120,000 per year' },
    ],
    included: [
      'Document submission',
      'First-year levy',
      'FOMEMA medical examination',
      'Maid visa',
      'Insurance',
      'Air ticket',
      'SST',
      'Transport',
    ],
    excluded: ['Levy for a second maid (RM180)', 'Second-year permit renewal'],
    warrantyTerms: [
      {
        situation: 'Maid fails the FOMEMA medical examination',
        terms: 'One-to-one replacement with no additional package charge.',
      },
      {
        situation: 'Unsatisfactory performance within 0–90 days',
        terms: 'Replacement for RM2,821 (processing fee and levy), plus the maid’s salary for the days worked.',
      },
      {
        situation: 'Maid runs away within 0–90 days',
        terms: 'Replacement for RM2,821 (processing fee and levy), plus the RM750 Immigration compound and the maid’s salary for the days worked.',
      },
    ],
  },
];

const zh: PackagePlan[] = [
  {
    id: 'indonesian',
    name: '印尼女佣配套',
    warranty: '保障 6 个月',
    priceFrom: 'RM12,888',
    prices: [
      { label: '穆斯林女佣', price: 'RM12,888', note: '另加交通费 RM3,000' },
      { label: '基督教／天主教女佣', price: 'RM15,500', note: '另加交通费 RM5,000（包含预支一个月薪水）' },
    ],
    facts: [
      { label: '基本薪水', value: '每月 RM1,500' },
      { label: '休息日', value: '每周一天；若不休息，每天补贴 RM87.50' },
      { label: 'SOCSO 社险', value: '由雇主每月缴付' },
      { label: '薪水发放', value: '需为女佣开设银行户口，每月转账薪水' },
      { label: '雇主收入要求（第一位女佣）', value: '年收入 RM84,000' },
      { label: '雇主收入要求（第二位女佣）', value: '年收入 RM144,000' },
    ],
    included: ['文件呈交', '第一年人头税', 'FOMEMA 体检', '女佣签证', '保险', '机票', 'SST 服务税'],
    excluded: ['第二位女佣的人头税（RM180）', '第二年准证更新'],
    warrantyTerms: [
      { situation: '女佣 FOMEMA 体检不合格', terms: '一对一更换，无需另付配套费用。' },
      {
        situation: '0–90 天内表现不满意',
        terms: '更换费用 RM2,800（行政费与人头税），另加女佣按实际工作天数计算的薪水。',
      },
      {
        situation: '0–90 天内女佣逃跑',
        terms: '更换费用 RM2,800（行政费与人头税），另加移民局罚款 RM250 及女佣按实际工作天数计算的薪水。',
      },
      {
        situation: '90–180 天内女佣逃跑',
        terms: '更换费用为中介费的 50%，另加移民局罚款 RM250 及女佣按实际工作天数计算的薪水。',
      },
    ],
  },
  {
    id: 'filipino',
    name: '菲律宾女佣配套',
    warranty: '保障 3 个月',
    priceFrom: 'RM14,888',
    prices: [{ label: '全包配套', price: 'RM14,888', note: '已包含 SST 与交通费' }],
    facts: [
      { label: '基本薪水', value: '每月 USD 500（约 RM2,100）' },
      { label: '休息日', value: '每周一天；若不休息，每天补贴 RM81' },
      { label: 'SOCSO 社险', value: '由雇主每月缴付' },
      { label: '薪水发放', value: '需为女佣开设银行户口，每月转账薪水' },
      { label: '雇主收入要求（第一位女佣）', value: '年收入 RM60,000' },
      { label: '雇主收入要求（第二位女佣）', value: '年收入 RM120,000' },
    ],
    included: ['文件呈交', '第一年人头税', 'FOMEMA 体检', '女佣签证', '保险', '机票', 'SST 服务税', '交通费'],
    excluded: ['第二位女佣的人头税（RM180）', '第二年准证更新'],
    warrantyTerms: [
      { situation: '女佣 FOMEMA 体检不合格', terms: '一对一更换，无需另付配套费用。' },
      { situation: '0–90 天内表现不满意', terms: '更换费用 RM2,821（行政费与人头税），另加女佣按实际工作天数计算的薪水。' },
      {
        situation: '0–90 天内女佣逃跑',
        terms: '更换费用 RM2,821（行政费与人头税），另加移民局罚款 RM750 及女佣按实际工作天数计算的薪水。',
      },
    ],
  },
];

export const packages: Record<Lang, PackagePlan[]> = { en, zh };
