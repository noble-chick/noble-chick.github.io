import { assetUrl } from '@/utils/assetUrl';

export interface WorkPortfolioEntry {
  title: string;
  whatIDid: string;
  result: string;
  whatILearned: string;
  whatWouldImprove?: string;
  image: {
    src: string;
    alt: string;
  };
}

export const workPortfolioEntries: WorkPortfolioEntry[] = [
  {
    title: 'Financial Actuals and Budget Monitoring',
    image: {
      src: assetUrl('assets/images/financial-dashboard.png'),
      alt: 'Illustrative financial dashboard for budget monitoring',
    },
    whatIDid:
      'Monitored expenditures, commitments and remaining budgets across four JPSSD branches. Reviewed financial information to identify discrepancies and support budget tracking.',
    result:
      'Supported ongoing budget monitoring across four branches by maintaining accurate financial records.',
    whatILearned:
      'Learned how financial actuals are tracked against budgets and used to support branch-level oversight.',
  },
  {
    title: 'P-Card Report Automation (Python)',
    image: {
      src: assetUrl('assets/images/pcard-automation.png'),
      alt: 'Workflow diagram illustrating Python P-card report automation',
    },
    whatIDid:
      'Built a Python script to process seven monthly P-card reports from Oracle BI. It renames each file using its cost centre and branch, matches it to the correct recipient, and prepares an Outlook email with the report attached, manager CC’d, and reporting details filled in.',
    result:
      'Reduced manual work and improved consistency in preparing monthly report emails.',
    whatILearned:
      'Applied Python to automate a repetitive workplace task and improve reporting efficiency.',
    whatWouldImprove:
      "I would improve the script's error handling so it can better handle missing or incorrectly named reports. This would make the process more reliable.",
  },
  {
    title: 'Journal Processing and Financial Controls',
    image: {
      src: assetUrl('assets/images/journal-workflow.png'),
      alt: 'Illustrative workflow for journal preparation, review and approval',
    },
    whatIDid:
      'Prepared financial journal entries, reviewed supporting documents and coordinated approvals. Maintained financial authority records and assisted with cost centre access requests.',
    result:
      'Supported accurate journal processing and the maintenance of financial authority records.',
    whatILearned:
      'Gained practical experience with journal procedures, approval processes and financial controls.',
  },
];
