// Case study content. Every fact here comes from the project repositories
// (README, SQL scripts, notebooks and source data). Keep it that way.
const BRANCH = 'maingit-config--user.name%22hashemhussienalialrbee%22';
const raw = (repo, path) =>
  `https://raw.githubusercontent.com/hashemhussienalialrbee/${repo}/${BRANCH}/${path
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;

export const CASE_STUDIES = [
  {
    slug: 'sales-data-warehouse',
    github: 'https://github.com/hashemhussienalialrbee/End-to-End-Sales-Data-Warehouse-BI-Project',
    title: 'End-to-End Sales Data Warehouse & Power BI Dashboard',
    seoTitle: 'Sales Data Warehouse & Power BI Dashboard Case Study | Hashem Al-Rabiee',
    description:
      'Case study: building a star schema sales data warehouse in SQL Server with T-SQL ETL, and a two-page Power BI dashboard with DAX KPIs for YoY growth, product contribution and segment analysis.',
    category: 'Data Warehousing & BI',
    summary:
      'A complete BI pipeline built from raw Excel files: a SQL Server data warehouse with a star schema, T-SQL ETL, analytical SQL with window functions, and a Power BI report for executives and analysts.',
    stats: [
      ['5.17M', 'Total sales'],
      ['+49%', 'YoY growth'],
      ['5,000', 'Sales transactions'],
      ['350', 'Customers'],
    ],
    tools: ['SQL Server', 'T-SQL', 'Star Schema', 'ETL', 'Power BI', 'DAX', 'Excel'],
    images: [
      { src: raw('End-to-End-Sales-Data-Warehouse-BI-Project', 'Sales Data Warehouse Implementation/04_PowerBI/Executive Overview.png'), alt: 'Executive Overview page of the sales Power BI dashboard with KPI cards, monthly sales trend and sales by product' },
      { src: raw('End-to-End-Sales-Data-Warehouse-BI-Project', 'Sales Data Warehouse Implementation/04_PowerBI/Advanced Analysis.png'), alt: 'Advanced Analysis page of the sales Power BI dashboard' },
    ],
    sections: [
      {
        heading: 'The goal',
        paragraphs: [
          'Turn four raw source files (sales, customers, products and dates) into a reliable analytical model that answers the questions a sales manager actually asks: how are we growing, which products drive revenue, and which customers matter most.',
        ],
      },
      {
        heading: 'The data',
        bullets: [
          '5,000 sales transactions (fact table source)',
          '350 customers across Retail and Corporate segments, in 4 cities in Jordan',
          '22 products in 5 categories: Electronics, Office Supplies, Furniture, Home Appliances and Gaming',
          'A daily date dimension covering 2022 to 2024 (1,096 days)',
        ],
      },
      {
        heading: 'Data warehouse design',
        paragraphs: [
          'The warehouse lives in SQL Server and is organised in three schemas: stg for staging the raw files, dim for dimensions and fact for the fact table. The model is a classic star schema: Fact_Sales in the centre, joined to Dim_Customer, Dim_Product and Dim_Date through surrogate keys.',
          'Loading is done in T-SQL: staging tables receive the source data, then INSERT … SELECT scripts populate the dimensions and the fact table.',
        ],
      },
      {
        heading: 'Analysis in SQL',
        paragraphs: [
          'Before building visuals, the key business questions were answered directly in SQL with window functions. For example, year-over-year growth with LAG:',
        ],
        code: `WITH yearly_sales AS (
  SELECT d.Year, SUM(f.SalesAmount) AS TotalSales
  FROM fact.Fact_Sales f
  JOIN dim.Dim_Date d ON f.DateKey = d.DateKey
  GROUP BY d.Year
)
SELECT Year, TotalSales,
  LAG(TotalSales) OVER (ORDER BY Year) AS PrevYearSales,
  (TotalSales - LAG(TotalSales) OVER (ORDER BY Year)) * 100.0
    / LAG(TotalSales) OVER (ORDER BY Year) AS YoYGrowthPercent
FROM yearly_sales
ORDER BY Year;`,
        after: [
          'Other queries ranked the top 5 products per year with ROW_NUMBER() and calculated each product\'s share of yearly revenue with SUM() OVER (PARTITION BY Year).',
        ],
      },
      {
        heading: 'The Power BI report',
        paragraphs: [
          'The report has two pages. Executive Overview gives the headline KPIs, the monthly trend and sales by category, product and city. Advanced Analysis goes deeper into product contribution and customer and time patterns.',
        ],
        bullets: [
          'DAX measures: Total Sales, Sales LY, YoY Growth %, Contribution %, Total Orders, Total Quantity and Average Order Value',
          'Slicers for year, category, customer type and city',
        ],
      },
      {
        heading: 'Key insights',
        bullets: [
          'Total sales reached 5.17M, with +49% year-over-year growth',
          'Retail customers generated about 72% of revenue, a concentration worth monitoring',
          'The top product, Stapler Heavy Duty, contributed only 5.1% of revenue, so sales are not dependent on a single item',
          'Electronics was the strongest category',
          '2023 was the peak year, and the decline in 2024 is the point that needs follow-up',
        ],
      },
    ],
  },
  {
    slug: 'student-dropout-prediction',
    github: 'https://github.com/hashemhussienalialrbee/Student-Dropout-Prediction',
    title: 'Student Dropout Prediction with Machine Learning',
    seoTitle: 'Student Dropout Prediction: Machine Learning Case Study | Hashem Al-Rabiee',
    description:
      'Case study: predicting student dropout on 10,000 records with Python and scikit-learn. Data cleaning, EDA, SMOTE for class imbalance, and tuned Logistic Regression, Decision Tree and Random Forest models.',
    category: 'Machine Learning',
    ctaTitle: 'Have a data question like this?',
    summary:
      'A team machine learning project that predicts whether a student is likely to drop out, built as a full workflow: cleaning, exploratory analysis, preprocessing, model tuning and honest evaluation on an untouched test set.',
    stats: [
      ['10,000', 'Student records'],
      ['0.76', 'Best recall (dropout)'],
      ['0.57', 'Best F1 (dropout)'],
      ['3', 'Models compared'],
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'imbalanced-learn', 'Matplotlib', 'Seaborn', 'Jupyter'],
    images: [],
    sections: [
      {
        heading: 'The question',
        paragraphs: [
          'Can we spot students who are likely to drop out before it happens? In this problem, missing an at-risk student costs far more than a false alarm, which shaped every modelling decision.',
          'This was a team project of four: Ola Alkurdi, Rua\'a Alkurdi, Noha Alsdifat and Hashem Al-Rabiee.',
        ],
      },
      {
        heading: 'Data cleaning and EDA',
        paragraphs: [
          'The dataset (from Kaggle) was inspected for missing values, duplicates, extreme values and wrong data types before any modelling. Exploratory analysis covered CGPA, attendance, stress index, family income, internet access and part-time employment.',
          'CGPA, attendance and stress came out as the factors most associated with dropout.',
        ],
      },
      {
        heading: 'Preprocessing',
        bullets: [
          'Train / validation / test split of 7,000 / 1,500 / 1,500 records',
          'Imbalanced target: about 24% of training students dropped out (1,648 of 7,000)',
          'Categorical encoding, feature scaling and feature engineering',
          'SMOTE applied inside the modelling pipeline, only on the training folds, so no synthetic data leaks into validation',
        ],
      },
      {
        heading: 'Modelling',
        paragraphs: [
          'Three models were tuned with GridSearchCV and Stratified 5-Fold Cross-Validation, optimising F1 for the dropout class. Each tuned model was checked for overfitting by comparing training and validation F1, then refit and evaluated once on the untouched test set.',
        ],
        table: {
          head: ['Model', 'Accuracy', 'Precision', 'Recall', 'F1'],
          rows: [
            ['Logistic Regression', '0.75', '0.47', '0.72', '0.57'],
            ['Decision Tree', '0.72', '0.44', '0.76', '0.56'],
            ['Random Forest', '0.75', '0.48', '0.68', '0.57'],
          ],
          note: 'Precision, recall and F1 refer to the dropout class, on the test set.',
        },
      },
      {
        heading: 'What we learned',
        bullets: [
          'Recall matters more than accuracy here: flagging a student who is fine is cheap, missing one who is about to leave is not',
          'The three models landed within about 0.01 F1 of each other, so the quality of the data and features mattered more than the choice of algorithm',
          'The Decision Tree reached the highest recall (0.76), while Logistic Regression and Random Forest tied on F1 (0.57)',
        ],
      },
    ],
  },
  {
    slug: 'customer-segmentation-dashboard',
    github: 'https://github.com/hashemhussienalialrbee/Customer-Segmentation',
    title: 'Customer Segmentation Dashboard in Power BI',
    seoTitle: 'Customer Segmentation Power BI Dashboard Case Study | Hashem Al-Rabiee',
    description:
      'Case study: a Power BI customer segmentation dashboard built on 2,000 customers and 5,000 orders, with RFM-based segments, revenue trends, category analysis and a global revenue map.',
    category: 'Customer Analytics',
    summary:
      'An interactive Power BI dashboard that segments customers by behaviour and shows where revenue comes from, by category, segment, city and time.',
    stats: [
      ['2,000', 'Customers'],
      ['5,000', 'Orders'],
      ['4.2M', 'Total revenue'],
      ['50', 'Products'],
    ],
    tools: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Map visuals'],
    images: [
      { src: raw('Customer-Segmentation', 'Customer_Segmentation/Customer_Segmentation.png'), alt: 'Customer Segmentation Power BI dashboard filtered to the Sports category, with KPI cards, sales over time, customer growth and a revenue map by city' },
    ],
    sections: [
      {
        heading: 'The goal',
        paragraphs: [
          'Give a marketing or sales team one place to see who their customers are, which segments are healthy or at risk, and which categories and locations drive revenue.',
        ],
      },
      {
        heading: 'The data',
        bullets: [
          '2,000 customers with demographics and join dates',
          '50 products in 5 categories: Clothing, Home, Electronics, Sports and Toys',
          '5,000 orders from 2022 to 2025',
          'An RFM table (recency, frequency, monetary) that assigns a segment to the 1,844 customers who placed orders',
          'A customer satisfaction survey',
        ],
      },
      {
        heading: 'Modelling and transformation',
        paragraphs: [
          'The tables were cleaned and shaped in Power Query and related in a star-style model, with orders as the fact table and customers, products and segments as dimensions. DAX measures drive the KPI cards and trend visuals.',
        ],
      },
      {
        heading: 'The dashboard',
        bullets: [
          'KPI cards for customers, quantity and revenue',
          'Sales over time and customer growth charts',
          'A world map of revenue by city',
          'Slicers for city, category and segment, so every visual can be filtered in one click',
        ],
        after: [
          'The screenshot above shows the dashboard filtered to the Sports category: 2,465 units and 755K in revenue.',
        ],
      },
      {
        heading: 'What the data shows',
        bullets: [
          'Total revenue across all categories is about 4.2M',
          'Clothing (1.03M) and Home (0.92M) are the largest categories by revenue',
          'At Risk customers (723) still account for about 1.29M, roughly 31% of revenue, which makes them a clear target for a win-back campaign',
          'Regular customers (1,121) order more often (3.1 orders on average vs 2.1) and bought much more recently',
        ],
      },
    ],
  },
];

export const CASE_STUDY_BY_GITHUB = Object.fromEntries(CASE_STUDIES.map((c) => [c.github, c.slug]));
