import { ServiceItem, UseCase, TechCategory, PricingItem, FAQItem } from '@/types';

export const CLOUD_SERVICES_DATA: ServiceItem[] = [
    {
        title: "Cloud Migration",
        items: [
            "Lift & Shift migration",
            "Re-platforming traditional apps",
            "Database migration (zero downtime)",
            "Cloud readiness assessment",
            "Legacy system modernization",
        ],
    },
    {
        title: "DevSecOps & Automation",
        items: [
            "CI/CD pipeline implementation",
            "Infrastructure as Code (Terraform)",
            "Security compliance (SOC2/HIPAA)",
            "Automated testing & deployment",
            "Container orchestration",
        ],
    },
    {
        title: "Cloud Native Development",
        items: [
            "Microservices architecture",
            "Serverless applications",
            "Event-driven systems",
            "Scalable APIs",
            "Multi-tenant SaaS platforms",
        ],
    },
    {
        title: "Cost Optimization",
        items: [
            "AWS/Azure bill reduction",
            "Reserved instance strategy",
            "Resource rightsizing",
            "Auto-scaling configuration",
            "Spot instance management",
        ],
    },
    {
        title: "Hybrid & Multi-Cloud",
        items: [
            "Cloud-agnostic architecture",
            "On-premise connectivity",
            "Disaster recovery planning",
            "Edge computing solutions",
            "Cross-cloud data replication",
        ],
    },
    {
        title: "Managed Services",
        items: [
            "24/7 System monitoring",
            "Incident response",
            "Patch management",
            "Performance tuning",
            "Security auditing",
        ],
    },
];

export const CLOUD_USE_CASES_DATA: UseCase[] = [
    {
        id: "fintech_migration",
        industry: "FinTech",
        title: "Legacy Banking Migration",
        challenge: "Monolithic on-prem banking core was slow, expensive, and hard to update.",
        solution: "Migrated to AWS microservices using EKS and RDS with zero downtime.",
        result: "40% cost reduction, deployment time reduced from weeks to hours.",
    },
    {
        id: "media_streaming",
        industry: "Media",
        title: "Global Streaming Platform",
        challenge: "Latency issues and high costs for a video platform serving 1M+ daily users.",
        solution: "Implemented CloudFront CDN and serverless transcoding pipeline.",
        result: "99.99% uptime, 60% reduction in bandwidth costs.",
    },
    {
        id: "healthcare_compliance",
        industry: "Healthcare",
        title: "HIPAA Compliant Infrastructure",
        challenge: "Startup needed enterprise-grade security to sell to hospitals.",
        solution: "Built automated compliant infrastructure with rigorous IAM and encryption.",
        result: "Passed security audit in 2 weeks, enabling $5M B2B contract.",
    },
    {
        id: "retail_scaling",
        industry: "E-Commerce",
        title: "Black Friday Scaling",
        challenge: "Site crashed during peak traffic, losing revenue.",
        solution: "Auto-scaling Kubernetes clusters and database read replicas.",
        result: "Handled 10x traffic spike with zero downtime.",
    },
];

export const CLOUD_TECH_STACK_DATA: TechCategory[] = [
    {
        title: "Cloud Providers",
        items: ["AWS", "Google Cloud Platform", "Microsoft Azure", "DigitalOcean"],
    },
    {
        title: "Infrastructure as Code",
        items: ["Terraform", "AWS CDK", "Pulumi", "Ansible", "CloudFormation"],
    },
    {
        title: "Containers & Orchestration",
        items: ["Docker", "Kubernetes (k8s)", "Amazon EKS", "Google GKE", "Helm"],
    },
    {
        title: "CI/CD & DevOps",
        items: ["GitHub Actions", "GitLab CI", "Jenkins", "ArgoCD", "CircleCI"],
    },
    {
        title: "Monitoring & Security",
        items: ["Prometheus", "Grafana", "Datadog", "PagerDuty", "SonarQube"],
    },
];

export const CLOUD_PRICING_DATA: PricingItem[] = [
    {
        title: "Cloud Migration Assessment",
        price: "$5k - $10k",
        timeline: "2 weeks",
        deliverable: "Readiness report + Architecture plan",
    },
    {
        title: "Infrastructure Setup",
        price: "$15k - $40k",
        timeline: "4-8 weeks",
        deliverable: "Production-ready environment",
    },
    {
        title: "DevOps Pipeline Implementation",
        price: "$10k - $25k",
        timeline: "3-5 weeks",
        deliverable: "Automated CI/CD workflows",
    },
    {
        title: "Managed Cloud Services",
        price: "$3k - $10k/month",
        deliverable: "24/7 Support & Maintenance",
    },
];

export const CLOUD_FAQ_DATA: FAQItem[] = [
    {
        question: "Which cloud provider should we choose?",
        answer: "It depends on your specific needs. AWS offers the broadest service set, GCP excels in data/AI, and Azure is great for enterprise Windows shops. We are cloud-agnostic and will recommend the best fit for your stack and budget.",
    },
    {
        question: "How do you handle migration downtime?",
        answer: "We typically use strategies like Blue/Green deployments or replication-based database migration to ensure near-zero downtime. We plan cutovers during low-traffic windows to minimize impact.",
    },
    {
        question: "Is the cloud actually cheaper?",
        answer: "It can be, but only if managed correctly. 'Lift and shift' often costs more initially. We focus on cloud-native optimization—using autoscaling and spot instances—to drive true cost savings.",
    },
    {
        question: "How do you ensure security?",
        answer: "We follow the Principle of Least Privilege. We implement strict IAM roles, encrypt data at rest and in transit, and set up automated security scanning in CI/CD pipelines compliant with SOC2/HIPAA.",
    },
    {
        question: "Do you offer 24/7 support?",
        answer: "Yes, our Managed Services packages include round-the-clock monitoring and incident response SLAs to ensure your critical infrastructure never goes down.",
    },
];
