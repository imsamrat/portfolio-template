export const skills = [
  { category: "Data Analysis", tools: ["Python (Pandas, NumPy)", "SQL (PostgreSQL, MySQL)", "Excel (Advanced)", "R"] },
  { category: "BI & Visualization", tools: ["Power BI", "Tableau", "Looker Studio", "D3.js"] },
  { category: "Databases", tools: ["PostgreSQL", "MySQL", "Snowflake", "MongoDB"] },
  { category: "Engineering", tools: ["ETL Pipelines", "Airflow", "AWS Redshift", "Git"] },
];

export const experience = [
  {
    role: "Senior Data Analyst",
    company: "TechCorp Solutions",
    period: "2022 - Present",
    description: "Leading data strategy for a SaaS product. Automated weekly reporting saving 20h/week. Built predictive churn models improving retention by 15%."
  },
  {
    role: "Business Intelligence Analyst",
    company: "Global Retail Inc.",
    period: "2019 - 2022",
    description: "Designed executive dashboards in Tableau. Analyzed customer behavior across 500+ stores. Optimized inventory allocation using SQL and Python."
  },
  {
    role: "Junior Data Associate",
    company: "FinData Startups",
    period: "2017 - 2019",
    description: "Cleaned and processed large datasets. Assisted in building financial models. Maintained Excel-based reporting tools."
  }
];

export const projects = [
  {
    id: 1,
    title: "E-commerce Sales Optimization",
    problem: "Client faced declining sales and unclear channel performance.",
    tech: ["Python", "Tableau", "SQL"],
    impact: "Identified underperforming channels, leading to a 20% ROI increase.",
    insight: "Mobile conversion was 40% lower; recommended UI fixes.",
    before: "Generic marketing spend",
    after: "Targeted ad allocation",
    stats: { "ROI Increase": "20%", "Ad Spend Saved": "$15k" }
  },
  {
    id: 2,
    title: "Customer Churn Prediction",
    problem: "High subscription cancellation rate without early warning.",
    tech: ["Python (Scikit-learn)", "Power BI", "SQL"],
    impact: "Built a Random Forest model with 85% accuracy.",
    insight: "Customers without usage in first 7 days were 3x likely to churn.",
    before: "Reactive retention",
    after: "Proactive outreach",
    stats: { "Retention Uplift": "12%", "Accuracy": "85%" }
  },
  {
    id: 3,
    title: "Supply Chain Dashboard",
    problem: "Lack of visibility into real-time inventory levels.",
    tech: ["Looker Studio", "BigQuery", "Apps Script"],
    impact: "Reduced stockouts by 30% through automated alerts.",
    insight: "Supplier B had consistent delays affecting Q4 stock.",
    before: "Manual spreadsheets",
    after: "Real-time automated dashboard",
    stats: { "Stockouts Reduced": "30%", "Hrs Saved/Wk": "10+" }
  }
];

// Chart Data Generators
export const getSalesData = (filter) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Randomize slightly based on filter just to show interaction
  const base = filter === 'Region A' ? 12000 : filter === 'Region B' ? 15000 : 13500;
  
  return {
    labels: months,
    datasets: [
      {
        label: 'Revenue ($)',
        data: months.map(() => base + Math.random() * 5000),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Target ($)',
        data: months.map(() => base + 3000),
        borderColor: '#94a3b8',
        borderDash: [5, 5],
        tension: 0,
        pointRadius: 0
      }
    ]
  };
};

export const getCustomerData = () => {
  return {
    labels: ['New', 'Returning', 'Dormant'],
    datasets: [
      {
        data: [30, 55, 15],
        backgroundColor: ['#3b82f6', '#10b981', '#cbd5e1'],
        borderWidth: 0
      }
    ]
  };
};

export const getForecastData = () => {
  return {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Actual',
        data: [400, 450, 480, null],
        backgroundColor: '#3b82f6',
      },
      {
        label: 'Forecast',
        data: [null, null, null, 520],
        backgroundColor: '#93c5fd', // Lighter blue
      }
    ]
  };
};
