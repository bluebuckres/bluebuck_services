import { AIML_ServiceItem, AIML_UseCase, AIML_TechCategory, AIML_PricingItem, AIML_FAQItem } from '@/types';

export const AIML_SERVICES_DATA: AIML_ServiceItem[] = [
    {
        title: "Predictive Analytics",
        items: [
            "Customer churn prediction",
            "Demand forecasting",
            "Risk scoring models",
            "Time series analysis",
            "Anomaly detection",
        ],
    },
    {
        title: "Natural Language Processing",
        items: [
            "Document classification",
            "Sentiment analysis",
            "Named entity recognition",
            "Text summarization",
            "Chatbots & virtual assistants",
        ],
    },
    {
        title: "Computer Vision",
        items: [
            "Object detection & tracking",
            "Image classification",
            "OCR & document extraction",
            "Face detection recognition",
            "Medical image analysis",
        ],
    },
    {
        title: "Generative AI",
        items: [
            "Custom GPT implementation",
            "Retrieval-Augmented Generation",
            "Fine-tuning language models",
            "Synthetic data generation",
            "AI-powered content creation",
        ],
    },
    {
        title: "Recommendation Systems",
        items: [
            "Personalized content",
            "Product recommendations",
            "Collaborative filtering",
            "Content-based filtering",
            "Hybrid approaches",
        ],
    },
    {
        title: "MLOps & Deployment",
        items: [
            "Model serving infrastructure",
            "A/B testing frameworks",
            "Model monitoring & retraining",
            "Feature stores",
            "Experiment tracking",
        ],
    },
];

export const AIML_USE_CASES_DATA: AIML_UseCase[] = [
    {
        id: "healthcare",
        industry: "Healthcare",
        title: "Diagnostic Assistant",
        challenge: "Radiologists overwhelmed, 48-hour turnaround on scan analysis.",
        solution: "Computer vision model for preliminary X-ray analysis.",
        result: "70% reduction in analysis time, 95.2% accuracy, humans review only flagged cases.",
    },
    {
        id: "fraud",
        industry: "FinTech",
        title: "Fraud Detection",
        challenge: "High false positives in transaction monitoring leading to customer dissatisfaction.",
        solution: "Real-time anomaly detection using ensemble deep learning models.",
        result: "40% reduction in false positives, preventing $2M in monthly fraud losses.",
    },
    {
        id: "pricing",
        industry: "E-Commerce",
        title: "Dynamic Pricing",
        challenge: "Static pricing unable to react to competitor moves and demand surges.",
        solution: "Reinforcement learning agent optimizing prices every 15 minutes.",
        result: "12% increase in margins, 8% increase in conversion rate.",
    },
    {
        id: "churn",
        industry: "SaaS",
        title: "Churn Prediction",
        challenge: "Reactive retention efforts after customers have already cancelled.",
        solution: "Behavioral sequence modeling to predict churn risk 30 days in advance.",
        result: "25% reduction in churn through proactive targeted interventions.",
    },
];

export const AIML_TECH_STACK_DATA: AIML_TechCategory[] = [
    {
        title: "Languages & Frameworks",
        items: ["Python", "Scikit-learn", "LightGBM", "TensorFlow", "XGBoost", "JAX", "Keras", "PyTorch", "Hugging Face Transformers"],
    },
    {
        title: "MLOps & Infrastructure",
        items: ["Docker", "Weights & Biases", "Kubeflow", "Kubernetes", "MLflow", "Apache Airflow", "DVC"],
    },
    {
        title: "Cloud ML Platforms",
        items: ["Google Vertex AI", "Databricks", "AWS SageMaker", "Azure ML Studio"],
    },
    {
        title: "Vector Databases",
        items: ["Milvus", "Chroma", "Pinecone", "Weaviate", "Qdrant"],
    },
    {
        title: "LLM & Generative AI",
        items: ["Anthropic Claude", "OpenAI API", "HuggingFace Inference", "LangChain", "LlamaIndex"],
    },
];

export const AIML_PRICING_DATA: AIML_PricingItem[] = [
    {
        title: "AI POC Development",
        price: "$15k - $35k",
        timeline: "4-8 weeks",
        deliverable: "Working prototype with real data",
    },
    {
        title: "Production ML System",
        price: "$50k - $250k",
        timeline: "12-20 weeks",
        deliverable: "Production-ready AI system with monitoring",
    },
    {
        title: "AI Advisory + Roadmap",
        price: "$15k - $25k",
        timeline: "4 weeks",
        deliverable: "Opportunity audit + Prioritized roadmap",
    },
    {
        title: "Retained AI Team",
        price: "$25k - $60k/month",
        deliverable: "Ongoing development, monitoring, optimization",
    },
];

export const AIML_FAQ_DATA: AIML_FAQItem[] = [
    {
        question: "Do we need clean data before starting?",
        answer: "Ideally, yes. However, part of our 'Problem Definition' phase involves assessing your current data maturity. We can often start with a smaller, cleaner subset or help you build the data pipelines needed to clean your data as part of the project.",
    },
    {
        question: "How accurate will the model be?",
        answer: "Accuracy depends heavily on the complexity of the problem and the quality of the data. We establish success metrics during the first week. For some problems, 80% accuracy is transformative; for others (like medical diagnosis), we aim for 95%+. We never promise 100%.",
    },
    {
        question: "What if the model makes a wrong prediction?",
        answer: "We design 'Human-in-the-loop' systems. When a model's confidence score is low, the system flags the case for human review. This ensures safety while still automating the vast majority of clear-cut decisions.",
    },
    {
        question: "Can you work with our existing data science team?",
        answer: "Absolutely. We often act as an accelerator, taking on specific complex modules (like moving a notebook to production or implementing a new LLM feature) while your team focuses on core business analytics.",
    },
    {
        question: "How long until we see ROI?",
        answer: "For a POC, we aim to demonstrate potential value within 6-8 weeks. Production systems typically start generating positive ROI within 3-6 months of deployment, depending on the scale of integration.",
    },
];
