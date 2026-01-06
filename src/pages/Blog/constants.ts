export const BLOG_CATEGORIES = [
    "All Posts",
    "DevOps",
    "AI & Machine Learning",
    "Data Engineering",
    "FinTech",
    "Cloud Architecture",
    "Case Studies",
    "Healthcare",
    "Tutorials"
];

export const RECENT_POSTS = [
    {
        title: "Building Real-Time Fraud Detection: From POC to 2M Transactions/Day",
        excerpt: "How we scaled a fraud detection system from prototype to production, handling Black Friday traffic without breaking.",
        category: "Data Engineering",
        readTime: "10 min read",
        date: "March 10, 2024",
        imageUrl: "https://picsum.photos/800/600?random=1"
    },
    {
        title: "HIPAA Compliance Isn't a Checklist—It's an Architecture",
        excerpt: "The technical decisions we make to ensure healthcare applications pass audits on the first try.",
        category: "Healthcare",
        readTime: "15 min read",
        date: "March 5, 2024",
        imageUrl: "https://picsum.photos/800/600?random=2"
    },
    {
        title: "The Hidden Cost of Technical Debt (Quantified)",
        excerpt: "We analyzed 20 legacy codebases and calculated the actual dollar cost of shortcuts. The numbers are shocking.",
        category: "Software Engineering",
        readTime: "8 min read",
        date: "March 15, 2024",
        imageUrl: "https://picsum.photos/800/600?random=3"
    },
    {
        title: "Kubernetes vs. Serverless: Decision Framework for 2024",
        excerpt: "Stop following trends. Here's how to choose the right infrastructure for YOUR use case.",
        category: "Cloud Architecture",
        readTime: "12 min read",
        date: "May 20, 2024",
        imageUrl: "https://picsum.photos/800/600?random=4"
    },
    {
        title: "Fine-Tuning LLMs on Medical Data: A Complete Guide",
        excerpt: "From data preparation to deployment, here's how we built a HIPAA-compliant medical chatbot with GPT-4.",
        category: "AI & Machine Learning",
        readTime: "20 min read",
        date: "Feb 12, 2024",
        imageUrl: "https://picsum.photos/800/600?random=5"
    },
    {
        title: "Data Pipelines That Don't Break at 3 AM",
        excerpt: "Error handling, idempotency, and monitoring strategies that actually work in production.",
        category: "Data Engineering",
        readTime: "22 min read",
        date: "March 21, 2024",
        imageUrl: "https://picsum.photos/800/600?random=6"
    }
];

export const SUGGESTED_GROUPS = [
    {
        title: "AI & Machine Learning",
        links: [
            "Explainable AI in Healthcare: Why Black Boxes Kill Trust",
            "The Real Cost of Training Custom LLMs (We Tracked Every Dollar)",
            "ML Model Drift: How to Detect It Before Your Users Do",
            "Building Recommendation Systems That Actually Recommend Well",
            "When NOT to Use AI: A Decision Framework"
        ]
    },
    {
        title: "Data Engineering",
        links: [
            "Snowflake vs. BigQuery vs. Redshift: We Tested All Three",
            "Real-Time Data Pipelines: Apache Kafka Deep Dive",
            "Data Quality: The Silent Killer of Analytics Projects",
            "Building Data Lineage: Why Compliance Auditors Love Us",
            "ETL vs. ELT: Making the Right Choice in 2024"
        ]
    },
    {
        title: "Cloud & Infrastructure",
        links: [
            "AWS Cost Optimization: How We Cut Clients' Bills by 40%",
            "Zero-Downtime Deployments: Blue-Green vs. Canary",
            "Kubernetes Security: Beyond the Basics",
            "Multi-Cloud Strategy: Hype vs. Reality",
            "Terraform Best Practices from 30+ Infrastructure Projects"
        ]
    },
    {
        title: "FinTech Specific",
        links: [
            "PCI-DSS Compliance Technical Architecture Guide",
            "Building Payment Systems: Lessons from Processing $500M",
            "KYC Automation with AI: Regulatory + Technical Guide",
            "High-Frequency Trading Infrastructure (for Small Players)",
            "Blockchain: When It Makes Sense (Spoiler: Rarely)"
        ]
    },
    {
        title: "Healthcare Specific",
        links: [
            "FHIR API Integration: Complete Implementation Guide",
            "EHR System Integration: Epic, Cerner, and the Rest",
            "Telehealth Platform Architecture: Security + Scalability",
            "Medical Imaging AI: From DICOM to Diagnosis",
            "Healthcare Data Privacy: HIPAA Technical Safeguards"
        ]
    },
    {
        title: "Software Engineering",
        links: [
            "Code Review Best Practices: What We Learned from 10 K PRs",
            "Testing Strategy: Unit, Integration, E2E (What We Actually Do)",
            "API Design: REST, GraphQL, gRPC—Decision Matrix",
            "Documentation That Developers Actually Read"
        ]
    }
];