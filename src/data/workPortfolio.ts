export interface WorkPortfolioEntry {
  title: string;
  whatIDid: string;
  result: string;
  whatILearned: string;
}

export const workPortfolioEntries: WorkPortfolioEntry[] = [
  {
    title: 'Financial Actuals and Budget Monitoring',
    whatIDid:
      'Monitored financial actuals across four JPSSD branches by reviewing expenditures, commitments and remaining budgets. Used financial information to identify discrepancies and support ongoing budget monitoring.',
    result:
      'Maintained visibility into expenditures, commitments and remaining budgets across four branches, supporting ongoing financial monitoring.',
    whatILearned:
      'Developed a better understanding of how actual expenditures are tracked against available budgets and how accurate financial information supports branch-level oversight.',
  },
  {
  title: 'P-Card Report Automation (Python)',
  whatIDid:
    'Built a Python script to process seven monthly P-card reports from Oracle BI. It renames each file using its cost centre and branch, matches it to the correct recipient, and prepares an Outlook email with the report attached, manager CC’d, and reporting details filled in.',
  result:
    'Reduced manual work and improved consistency in preparing monthly report emails.',
  whatILearned:
    'Applied Python to automate a repetitive workplace task and improve reporting efficiency.',
  },
  {
    title: 'Journal Processing and Financial Controls',
    whatIDid:
      'Supported financial journal processing, including preparing journal entries, reviewing supporting information and coordinating approvals. Also maintained financial authority records and assisted with access requests across cost centres.',
    result:
      'Supported the processing and review of financial journals while helping maintain accurate financial authority and access records.',
    whatILearned:
      'Gained practical experience with financial controls, approval processes and the importance of accurate documentation when recording and managing public-sector expenditures.',
  },
];
