import { assetUrl } from '@/utils/assetUrl';

export interface WorkPortfolioEntry {
  title: string;
  whatIDid: string;
  result: string;
  whatILearned: string;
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
      'Monitored expenditures, commitments and remaining budgets across three JPSSD branches. Used Excel PivotTables to analyze financial reports for actuals reporting, identify discrepancies and support budget tracking.',
    result:
      'Achieved 99% accuracy in financial reconciliation and reduced reconciliation processing time by 80%.',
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
      'Reduced the time required to prepare and distribute monthly P-card reports by 70%, while improving consistency in the process.',
    whatILearned:
      'Applied Python to automate a repetitive workplace task and improve reporting efficiency.',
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
      'Maintained continuity of signing authority records, ensuring updates and approvals were processed without interruptions or gaps.',
    whatILearned:
      'Gained practical experience with journal procedures, approval processes and financial controls.',
  },
];
