import type { SiteContent } from '@/lib/types';

// Sources: Oct 2026 résumé, Accredible credential records, blog RSS feed,
// saturdata.github.io, and the public LinkedIn profile.
export const siteContent: SiteContent = {
  profile: {
    name: "Sam LaFell",
    role: "Data engineer and data platform architect at Snowflake.",
    lede:
      "I design how enterprises get data into Snowflake: ingestion across every cloud and on-prem, " +
      "open lakehouse architectures with Iceberg, and data models people can actually read. " +
      "6.5+ years across Snowflake, IQVIA, Ameriprise, Capgemini, and Terminix. " +
      "I write about the craft at {blog}.",
    location: "Raleigh, NC",
    resumeUrl: "/resume.pdf",
  },

  blog: {
    name: "Dancing with Data",
    url: "https://blog.samlafell.com/",
    feedUrl: "https://blog.samlafell.com/feed",
    subscribeUrl: "https://blog.samlafell.com/subscribe",
  },

  strengths: [
    {
      title: "Ingestion & migrations",
      body:
        "Design Openflow ingestion architectures across clouds and on-prem networks; rebuilt a Scala/Hadoop " +
        "backend in Snowpark Python and cut query runtime more than 40%.",
    },
    {
      title: "Cost & performance",
      body:
        "Cut Athena data scanned 75% at Ameriprise; found $30M in overstated LTV at Terminix, saving over " +
        "$2M a year in marketing spend.",
    },
    {
      title: "Making data legible",
      body:
        "80+ pages of pipeline specification, Cursor and dbt training for Snowflake Professional Services, " +
        "and a podcast and workshops for people entering the field.",
    },
  ],

  tools: [
    "Python", "SQL", "Snowflake", "Snowpark", "dbt", "Airflow", "Apache Iceberg",
    "Spark", "Databricks", "DuckDB", "AWS", "Azure", "Kimball modeling",
  ],

  experience: [
    {
      company: "Snowflake",
      companyUrl: "https://snowflake.com",
      role: "Data Platform Architect",
      startDate: "2026-06",
      location: "Menlo Park, CA (Remote)",
      summary:
        "Ingestion architectures with Openflow across clouds and on-prem; Iceberg and Horizon Catalog " +
        "guidance for US East and LATAM acquisition accounts.",
      achievements: [
        {
          description: "Design architectures for customers to ingest data into Snowflake with Openflow, across all clouds and on-prem deployments and their networking setups",
          metric: "Multi-cloud Ingestion",
        },
        {
          description: "Advise clients on Iceberg best practices and Snowflake Horizon Catalog, testing implementations across clouds and federating the catalog with other compute engines",
          metric: "Open Lakehouse",
        },
      ],
      techStack: ["Snowflake", "Openflow", "Apache Iceberg", "Horizon Catalog"],
    },
    {
      company: "Snowflake",
      companyUrl: "https://snowflake.com",
      role: "Solutions Architect",
      startDate: "2024-10",
      endDate: "2026-05",
      location: "Menlo Park, CA (Remote)",
      summary:
        "Snowpark ingestion POCs, guidance on a Java/Oracle Exadata migration, and Cortex Agent chatbots " +
        "for Professional Services clients.",
      achievements: [
        {
          description: "Designed and tested ingestion patterns (Parquet, JSON, Iceberg; internal and external tables) to find the optimal loading approach for each data type",
          metric: "Ingestion Patterns",
        },
        {
          description: "Built Snowpark POCs for a Canadian data services company, including multi-threaded functions that decrypt PGP and decompress GZIP files, and guided its Java/Oracle Exadata migration to Snowflake",
          metric: "Migration",
        },
        {
          description: "Built Cortex Agent chatbots for multiple clients on Snowflake's semantic layer (Semantic Views, Agent API)",
          metric: "AI Agents",
        },
        {
          description: "Created Cursor IDE training, a dbt platform migration deck, and feature-adoption trackers for Professional Services leadership",
          metric: "Enablement",
        },
      ],
      techStack: ["Snowflake", "Snowpark", "Python", "Cortex Agents", "Iceberg", "dbt"],
    },
    {
      company: "IQVIA",
      companyUrl: "https://iqvia.com",
      role: "Staff Architect",
      startDate: "2023-08",
      endDate: "2024-10",
      location: "Bridgewater, NJ (Remote)",
      summary:
        "Rebuilt a Scala/Hadoop backend in Snowpark Python (40%+ faster queries); wrote 80+ pages of " +
        "pipeline specifications for a new data model.",
      achievements: [
        {
          description: "Reengineered a Scala backend on a Hadoop (Hive) edge node into Snowflake stored procedures and Snowpark Python, orchestrated with Automic",
          metric: "40% Runtime Reduction",
        },
        {
          description: "Wrote 80+ pages of pipeline specifications before build and contributed to a new data model with clearer names and stricter typing",
          metric: "Data Quality",
        },
        {
          description: "Served as technical lead across multiple systems, ensuring alignment with enterprise architectural guardrails",
          metric: "Technical Leadership",
        },
      ],
      techStack: ["Scala", "Hadoop", "Hive", "Snowflake", "Snowpark", "Python"],
    },
    {
      company: "Ameriprise Financial",
      companyUrl: "https://ameriprise.com",
      role: "Data Science Manager",
      startDate: "2023-02",
      endDate: "2023-08",
      location: "Minneapolis, MN (Remote; Apex Systems contract)",
      summary:
        "Cut Athena data scanned 75% with partitioning and data skipping; automated ML scoring on SageMaker.",
      achievements: [
        {
          description: "Recreated SQL and Python queries in Dataiku, cutting data scanned in Athena by 75% with partitioning and data skipping",
          metric: "75% Reduction in Data Scanned",
        },
        {
          description: "Automated ML scoring and reporting pipelines with AWS SageMaker, S3, and Athena for continuous model feedback",
          metric: "Continuous ML",
        },
      ],
      techStack: ["Python", "SQL", "Dataiku", "AWS SageMaker", "AWS Athena", "S3"],
    },
    {
      company: "PPL Corporation",
      companyUrl: "https://pplweb.com",
      role: "Data Scientist",
      startDate: "2022-06",
      endDate: "2023-01",
      location: "Allentown, PA (Remote)",
      summary:
        "Mentored three data scientists on statistical testing and clustering to site covered conductor, in Databricks.",
      achievements: [
        {
          description: "Co-designed a Python solution and mentored three data scientists recommending covered-conductor locations with statistical testing, clustering, and time-series analysis in Databricks",
          metric: "Mentorship",
        },
        {
          description: "Standardized engineering practices including Cookiecutter, pre-commit hooks, and unit testing across the DS team",
          metric: "Engineering Excellence",
        },
      ],
      techStack: ["Python", "Databricks", "Azure", "Git", "Unit Testing"],
    },
    {
      company: "Capgemini",
      companyUrl: "https://capgemini.com",
      role: "Data Science Consultant",
      startDate: "2022-01",
      endDate: "2022-06",
      location: "Atlanta, GA (Remote)",
      summary:
        "Tuned billion-row Spark joins via execution plans and Delta Lake; shipped an NLP dashboard with Docker and Streamlit.",
      achievements: [
        {
          description: "Optimized multi-table joins across billions of rows by analyzing Spark execution plans and Delta Lake commands",
          metric: "Big Data Optimization",
        },
        {
          description: "Deployed an NLP-based Streamlit dashboard via Docker, automating analysis of employee feedback",
          metric: "Process Automation",
        },
      ],
      techStack: ["Spark", "Databricks", "Delta Lake", "Python", "Docker", "Streamlit"],
    },
    {
      company: "Terminix",
      companyUrl: "https://terminix.com",
      role: "Marketing Data Scientist",
      startDate: "2020-07",
      endDate: "2022-01",
      location: "Memphis, TN (Remote)",
      summary:
        "SQL audit found $30M in overstated LTV ($2M+ a year saved); Prophet forecasts in Power BI for digital strategy.",
      achievements: [
        {
          description: "Found $30M in overstated LTV by optimizing a 1,000-line SQL query and uncovering misaligned assumptions, saving over $2M a year in marketing spend",
          metric: "$2M+ Annual Savings",
        },
        {
          description: "Built Power BI dashboards on indexed Google demand data, with Prophet time-series forecasts, to guide digital strategy",
          metric: "Strategic Analytics",
        },
      ],
      techStack: ["SQL", "SSMS", "Python", "Prophet", "PowerBI"],
    },
  ],

  // Verified via Accredible (issued to Samuel LaFell)
  certifications: [
    {
      name: "SnowPro Advanced: Architect",
      issuer: "Snowflake",
      dateObtained: "2025-10",
      expirationDate: "2027-10",
      credentialUrl: "https://achieve.snowflake.com/87350f3d-6de8-4ef7-944b-d8710aad5bea",
    },
    {
      name: "SnowPro Core",
      issuer: "Snowflake",
      dateObtained: "2024-11",
      expirationDate: "2028-12",
      credentialUrl: "https://achieve.snowflake.com/ac1d6f5b-1c33-42aa-b5d0-ba9d090c79e7",
    },
  ],

  projects: [
    {
      title: "Saturdata",
      kind: "Podcast",
      description:
        "Co-host with Shifra Williams: humanizing the data world for the next generation of data engineers and analysts.",
      dates: "2025 — now",
      link: { label: "Listen", url: "https://saturdata.github.io/" },
    },
    {
      title: "Full Stack Data Workshop",
      kind: "Teaching",
      description:
        "Created and taught in-person, learn-and-build workshops on data engineering and analytics for people new to the field.",
      dates: "2024",
      link: { label: "About", url: "https://blog.samlafell.com/p/introducing-the-full-stack-data-workshop" },
    },
  ],

  // Fallback only; the page pulls the latest posts from the feed at build time.
  articles: [
    {
      title: "Why Security, Privacy, and Governance are the future for data ICs",
      url: "https://blog.samlafell.com/p/why-security-privacy-and-governance",
      publishedDate: "2026-02-02",
    },
    {
      title: "Announcing... Saturdata!",
      url: "https://blog.samlafell.com/p/announcing-saturdata",
      publishedDate: "2025-08-18",
    },
    {
      title: "I thought I knew better: another wasted night with Cursor and Claude",
      url: "https://blog.samlafell.com/p/i-thought-i-knew-better-another-wasted",
      publishedDate: "2025-06-04",
    },
  ],

  education: [
    {
      degree: "M.S. in Analytics",
      school: "Institute for Advanced Analytics, NC State University",
      year: "2020",
    },
    {
      degree: "B.A. in Communication; B.A. in Foreign Languages & Literatures",
      school: "NC State University",
      year: "2018",
    },
  ],

  languages: ["English", "Spanish (full professional proficiency)"],

  contact: {
    email: "datasolutions@samlafell.com",
    blurb: "Always up for interesting data problems and hard migrations.",
    links: [
      { label: "GitHub", url: "https://github.com/samlafell" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/samlafell" },
      { label: "Substack", url: "https://blog.samlafell.com/" },
    ],
  },
};

export default siteContent;
