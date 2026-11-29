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
    title: 'P-Card Report Distribution Automation (Python)',
    whatIDid:
      'Developed a Python automation for the monthly distribution of seven P-card reports downloaded from Oracle BI. Each report corresponds to a different cost centre. The script extracts the cost centre number and branch name to rename each report, identifies the appropriate recipient, attaches the report to an Outlook email, adds my manager in CC, and generates the email subject and body based on the reporting month.',
    result:
      'Automated the preparation of seven monthly report emails, reducing repetitive manual work and helping ensure each report is matched with the correct cost centre and recipient.',
    whatILearned:
      'Applied Python to improve an existing workplace process. This gave me practical experience using programming to automate repetitive tasks and improve consistency in financial reporting.',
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
