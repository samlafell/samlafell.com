import type { SiteContent } from '@/lib/types';

export const siteContent: SiteContent = {
  profile: {
    name: "Samuel LaFell",
    pronouns: "he/him",
    tagline: "Data Engineer & Solutions Architect",
    location: "Raleigh, NC",
    timezone: "EST",
    avatarUrl: "/avatar.svg",
  },

  socials: [
    {
      platform: 'github',
      url: 'https://github.com/samlafell',
      label: 'GitHub',
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/samlafell',
      label: 'LinkedIn',
    },
    {
      platform: 'email',
      url: 'mailto:datasolutions@samlafell.com',
      label: 'Email',
    },
  ],

  about: {
    headline: "Data Engineer with 6.5+ years of experience building and optimizing data pipelines across enterprise environments.",
    paragraphs: [
      "I specialize in translating complex business problems into scalable architectures leveraging Python, cloud services, and modern data platforms. My background spans Solutions Architecture, Data Science, and Analytics Engineering, with a proven track record in marketing analytics, AI implementation, and architectural governance.",
    ],
    bullets: [
      "Cloud-native data architectures (Snowflake, AWS, Azure)",
      "Open lakehouse architectures (Iceberg, Horizon Catalog)",
      "Scalable ETL/ELT pipeline design",
    ],
  },

  // Simplified skill categories per design brief
  skillCategories: [
    {
      name: "Languages",
      skills: [
        { name: "Python", proficiency: "expert" },
        { name: "SQL", proficiency: "expert" },
        { name: "Scala", proficiency: "proficient" },
        { name: "Rust", proficiency: "familiar" },
      ],
    },
    {
      name: "Data Stack",
      skills: [
        { name: "Snowflake", proficiency: "expert" },
        { name: "Databricks", proficiency: "expert" },
        { name: "dbt", proficiency: "expert" },
        { name: "Airflow", proficiency: "expert" },
        { name: "Spark", proficiency: "expert" },
        { name: "Kafka", proficiency: "proficient" },
      ],
    },
    {
      name: "Cloud & Systems",
      skills: [
        { name: "AWS (S3, IAM, Athena, SageMaker)", proficiency: "expert" },
        { name: "Azure", proficiency: "proficient" },
        { name: "Delta Lake", proficiency: "expert" },
        { name: "Data Modeling", proficiency: "expert" },
      ],
    },
    {
      name: "Infrastructure",
      skills: [
        { name: "Docker", proficiency: "expert" },
        { name: "Git", proficiency: "expert" },
        { name: "CI/CD", proficiency: "expert" },
        { name: "Terraform", proficiency: "proficient" },
      ],
    },
  ],

  certifications: [
    {
      // Verified via Accredible: issued to Samuel LaFell 2025-10-24, expires 2027-10-24
      name: "SnowPro Advanced: Architect",
      issuer: "Snowflake",
      dateObtained: "2025-10",
      expirationDate: "2027-10",
      credentialUrl: "https://achieve.snowflake.com/87350f3d-6de8-4ef7-944b-d8710aad5bea",
    },
    {
      // Verified via Accredible: issued to Samuel LaFell 2024-11-27, expires 2028-12-09
      name: "SnowPro Core",
      issuer: "Snowflake",
      dateObtained: "2024-11",
      expirationDate: "2028-12",
      credentialUrl: "https://achieve.snowflake.com/ac1d6f5b-1c33-42aa-b5d0-ba9d090c79e7",
    },
  ],

  projects: {
    subhead: "Selected systems and initiatives designed for scale and real-world impact.",
    entries: [
      {
        title: "Saturdata Podcast",
        description: "Co-creator and co-host of Saturdata (since May 2025), a podcast and platform focused on data engineering and analytics lessons for newcomers to the field.",
        type: "Education",
        techStack: ["Content Creation", "Community Building"],
        liveUrl: "https://saturdata.github.io/",
        isPublic: true,
        featured: true,
      },
      {
        title: "Full Stack Data Workshop",
        description: "Created and taught in-person, learn-and-build data workshops (Jan–Jun 2024) covering data engineering and analytics for newcomers to the field.",
        type: "Education",
        techStack: ["Python", "SQL", "Data Modeling", "ETL"],
        scale: "Raleigh, in person",
        liveUrl: "https://blog.samlafell.com/p/introducing-the-full-stack-data-workshop",
        isPublic: true,
        featured: true,
      },
    ]
  },

  experience: {
    subhead: "Proven track record of delivering measurable impact at scale.",
    entries: [
      {
        company: "Snowflake",
        companyUrl: "https://snowflake.com",
        role: "Data Platform Architect, Acquisitions: US East & LATAM",
        startDate: "2026-06",
        location: "Menlo Park, CA (Remote)",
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
        company: "Ameriprise Financial (Apex Systems contract)",
        companyUrl: "https://ameriprise.com",
        role: "Data Science Manager",
        startDate: "2023-02",
        endDate: "2023-08",
        location: "Minneapolis, MN (Remote)",
        achievements: [
          {
            description: "Optimized SQL and Python queries in Dataiku pipelines, significantly reducing scanned data volume in Athena",
            metric: "75% Reduction in Data Scanned",
          },
          {
            description: "Automated ML scoring and reporting pipelines leveraging AWS SageMaker, S3, and Athena for continuous model feedback",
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
        achievements: [
          {
            description: "Optimized multi-table joins across billions of rows by analyzing Spark execution plans and Delta Lake commands",
            metric: "Big Data Optimization",
          },
          {
            description: "Deployed an NLP-based Streamlit dashboard via Docker, automating analysis of large-scale employee feedback datasets",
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
    ]
  },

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

  // From LinkedIn
  languages: ["English (native)", "Spanish (full professional)"],

  // From https://blog.samlafell.com/feed (Dancing with Data, Substack)
  articles: [
    {
      title: "Why Security, Privacy, and Governance are the future for data ICs",
      platform: "Substack",
      url: "https://blog.samlafell.com/p/why-security-privacy-and-governance",
      publishedDate: "2026-02-02",
    },
    {
      title: "Announcing... Saturdata!",
      platform: "Substack",
      url: "https://blog.samlafell.com/p/announcing-saturdata",
      publishedDate: "2025-08-18",
    },
    {
      title: "I thought I knew better: another wasted night with Cursor and Claude",
      platform: "Substack",
      url: "https://blog.samlafell.com/p/i-thought-i-knew-better-another-wasted",
      publishedDate: "2025-06-04",
    },
    {
      title: "Let's use MCP: No fluff approach for Developers and Engineers",
      platform: "Substack",
      url: "https://blog.samlafell.com/p/lets-use-mcp-no-fluff-approach-for",
      publishedDate: "2025-05-27",
    },
  ],

  contact: {
    email: "datasolutions@samlafell.com",
    ctaText: "Get in Touch",
    headline: "Let's Build Something Together",
    description: "I'm always interested in hearing about new opportunities and challenging data problems.",
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
  ],
};

export default siteContent;
