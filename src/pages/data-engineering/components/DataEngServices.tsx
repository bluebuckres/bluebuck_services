import React from 'react';
import { Database, Server, Workflow, Activity, PieChart, ShieldCheck } from 'lucide-react';

const dataEngServicesList = [
  {
    title: "DATA PIPELINES (ETL/ELT)",
    icon: Workflow,
    items: ["Automated data extraction from any source", "Reliable data transformation", "Error handling & notifications", "Cost optimization", "High availability setup"]
  },
  {
    title: "DATA WAREHOUSING",
    icon: Database,
    items: ["Modern cloud data warehouses", "Schema design & optimization", "Slowly changing dimensions", "Partitioning & clustering techniques", "Access control management"]
  },
  {
    title: "DATA LAKES & LAKEHOUSES",
    icon: Server,
    items: ["Raw file storage (S3, GCS, ADLS)", "Structured / Semi-structured", "Efficient file formats (Parquet, Avro)", "Table format (Iceberg, Hudi, Delta)"]
  },
  {
    title: "REAL-TIME STREAMING",
    icon: Activity,
    items: ["Kafka / Kinesis architecture", "Stream processing (Flink, Spark)", "Real-time aggregation", "Event-driven architectures"]
  },
  {
    title: "ANALYTICS & BI",
    icon: PieChart,
    items: ["Interactive dashboards", "Custom analytics applications", "Embedded analytics", "Self-service reporting"]
  },
  {
    title: "DATA GOVERNANCE",
    icon: ShieldCheck,
    items: ["Data lineage tracking", "PII identification & masking", "Access control (RBAC)", "Data catalog implementation", "Quality monitoring"]
  }
];

export const DataEngServices: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-[#0f1623]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Header */}
          <div className="md:w-1/4">
            <h2 className="text-3xl font-bold mb-4 uppercase tracking-wider text-gray-900 dark:text-white">
              What <br /> We <br /> Build
            </h2>
            <div className="w-12 h-1 bg-primary mb-6"></div>
          </div>

          {/* Grid */}
          <div className="md:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataEngServicesList.map((service, index) => (
              <div 
                key={index}
                className="p-6 bg-gray-50 dark:bg-card-dark rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <service.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                </div>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 mr-2 flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};