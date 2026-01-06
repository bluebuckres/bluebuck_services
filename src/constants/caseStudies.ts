import { CaseStudy } from '@/types';

export const CASE_STUDIES_DATA: CaseStudy[] = [
    {
        id: '1',
        title: "AI-Powered Patient Intake System: Revolutionizing Healthcare Efficiency",
        client: "Mid-sized healthcare network",
        industry: "Healthcare",
        category: "Healthcare",
        timeline: "16 weeks",
        teamSize: 6,
        challenge: "Manual patient intake procedures led to significant delays (15+ minutes per patient), high staff burden, a 12% error rate, and considerable patient frustration. The client required an intelligent automation solution that ensured high accuracy and strict HIPAA compliance.",
        techStack: ["React Native", "Python FastAPI", "HL7 FHIR"],
        technicalArchitecture: [
            "Sophisticated speech-to-text NLP engine (achieving 99.2% accuracy)",
            "Real-time insurance verification via robust API integration",
            "Seamless EHR integration (Epic Interconnect) for data synchronization",
            "AI-powered form pre-population for accelerated data entry"
        ],
        features: [
            "Intuitive voice-activated intake forms",
            "Automated real-time insurance eligibility checking",
            "Intelligent smart field validation and error correction",
            "Comprehensive multi-language support for diverse patient populations"
        ],
        results: [
            { icon: "schedule", text: "Intake time reduced: 15 min → 3 min" },
            { icon: "trending_down", text: "Error rate plummeted: 12% → 0.8%" },
            { icon: "savings", text: "Annual cost savings: $140K+" },
            { icon: "groups", text: "Patient throughput increased: +40%" }
        ],
        highlightStats: [
            { value: "Processed 50,000+", label: "patient intakes in 6 months" },
            { value: "99.97% Uptime", label: "HIPAA compliant architecture" },
            { value: "<800ms", label: "API response time" }
        ],
        testimonial: {
            quote: "Bluebuck didn't just build software—they deeply understood our workflows. They addressed our core pain points and delivered a system that feels like it was designed by someone who's worked in healthcare for years, showing true thought leadership.",
            author: "Dr. Priya Malhotra",
            role: "Chief Medical Officer"
        }
    },
    {
        id: '2',
        title: "Real-Time Fraud Detection Engine: Securing Digital Transactions",
        client: "Leading digital payments startup",
        industry: "FinTech",
        category: "FinTech",
        timeline: "20 weeks",
        teamSize: 5,
        challenge: "The client's rule-based fraud detection system was inadequate, catching only 60% of fraud attempts. A high false positive rate (15%) blocked legitimate transactions, leading to user frustration. A new ML-powered solution with sub-second latency was critical.",
        techStack: ["Apache Kafka", "Python", "TensorFlow"],
        technicalArchitecture: [
            "High-performance real-time feature engineering pipeline",
            "Ensemble ML models (XGBoost + Neural Networks) for superior accuracy",
            "Scalable streaming analytics (Apache Kafka + Apache Flink)",
            "Low-latency real-time scoring API for instant decisions"
        ],
        features: [
            "200+ engineered features (transaction patterns, device fingerprinting)",
            "Training data: 10M+ historical transactions utilized",
            "Daily model retraining pipeline for adaptive threat detection",
            "Comprehensive audit logging for regulatory compliance"
        ],
        results: [
            { icon: "security", text: "Fraud detection rate soared: 60% → 97%" },
            { icon: "thumb_up", text: "False positives drastically reduced: 15% → 2%" },
            { icon: "verified_user", text: "Annual fraud prevented: $3.2M+" },
            { icon: "bolt", text: "Latency improved dramatically: 2 minutes → 400ms" }
        ],
        highlightStats: [
            { value: "Real-time", label: "Scores every transaction" },
            { value: "Auto-scaling", label: "Handles 10x traffic spikes" },
            { value: "Compliant", label: "Complete audit trail" }
        ],
        testimonial: {
            quote: "We interviewed 5 ML firms, but Bluebuck was the only one that truly understood our critical need to minimize false positives. They demonstrated a profound understanding that blocking good customers is often worse than missing some fraud.",
            author: "Akash Mehta",
            role: "CTO & Co-Founder"
        }
    },
    {
        id: '3',
        title: "Cloud Migration & Modernization: Legacy to Serverless",
        client: "Global Logistics Provider",
        industry: "Logistics",
        category: "Cloud",
        timeline: "24 weeks",
        teamSize: 8,
        challenge: "An aging monolithic on-premise system was causing frequent downtimes and inhibiting scalability during peak shipping seasons. The client needed a zero-downtime migration to a cloud-native serverless architecture.",
        techStack: ["AWS Lambda", "DynamoDB", "Terraform", "React"],
        technicalArchitecture: [
            "Microservices architecture using AWS Lambda",
            "Event-driven design with Amazon EventBridge",
            "Infrastructure as Code (IaC) using Terraform",
            "CI/CD pipelines with GitHub Actions"
        ],
        features: [
            "Auto-scaling based on real-time demand",
            "Global content delivery via CloudFront",
            "Granular cost monitoring and optimization",
            "Legacy data migration with 99.999% integrity"
        ],
        results: [
            { icon: "cloud_done", text: "Infrastructure costs reduced by 45%" },
            { icon: "speed", text: "Deployment time: 2 days → 15 minutes" },
            { icon: "trending_up", text: "Uptime improved to 99.99%" },
            { icon: "language", text: "Latency reduced by 60% globally" }
        ],
        highlightStats: [
            { value: "Zero", label: "Downtime during migration" },
            { value: "45%", label: "Reduction in TCO" },
            { value: "15 min", label: "Deployment cycle" }
        ],
        testimonial: {
            quote: "The transition was seamless. Bluebuck's team handled the complexity of our legacy data with incredible precision. Our system is now faster, cheaper, and infinitely more scalable.",
            author: "Sarah Jenkins",
            role: "VP of Engineering"
        }
    }
];

export const CASE_STUDY_STATS = [
    { value: "$12M+", label: "Total ROI Generated" },
    { value: "43%", label: "Average ROI (Year 1)" },
    { value: "99.7%", label: "Average Uptime" },
    { value: "10B+", label: "Records Processed" },
    { value: "97%", label: "ML Model Accuracy" },
    { value: "85%+", label: "Client Retention" },
    { value: "<100ms", label: "API Response Time" },
    { value: "30+", label: "Projects Delivered" }
];

export const CASE_STUDY_CATEGORIES = [
    'All',
    'Healthcare',
    'FinTech',
    'AI/ML',
    'Data Engineering',
    'Cloud',
    'Web Apps'
];
