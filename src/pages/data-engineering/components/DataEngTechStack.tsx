import React from 'react';

const techCategories = [
  {
    name: "Orchestration",
    tools: [
      { name: "Apache Airflow", featured: true },
      { name: "Prefect" },
      { name: "Dagster" },
      { name: "Luigi" }
    ]
  },
  {
    name: "Processing",
    tools: [
      { name: "Pandas" },
      { name: "Polars" },
      { name: "Apache Spark" },
      { name: "dbt" },
      { name: "DuckDB" }
    ]
  },
  {
    name: "Streaming",
    tools: [
      { name: "Google Pub/Sub" },
      { name: "AWS Kinesis" },
      { name: "Apache Kafka" },
      { name: "Apache Flink" }
    ]
  },
  {
    name: "Storage",
    tools: [
      { name: "Delta Lake" },
      { name: "Snowflake" },
      { name: "AWS Redshift" },
      { name: "Google BigQuery" },
      { name: "Databricks" }
    ]
  },
  {
    name: "Cloud",
    tools: [
      { name: "AWS" },
      { name: "GCP" },
      { name: "Azure" }
    ]
  }
];

export const DataEngTechStack: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-[#0f1623] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-0 transform translate-x-1/3 -translate-y-1/2 w-[600px] h-[600px] border border-red-500 rounded-full opacity-5 pointer-events-none hidden lg:block"></div>
      <div className="absolute top-1/2 right-0 transform translate-x-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold mb-12 uppercase tracking-wider text-gray-900 dark:text-white">
          Technology Stack
        </h2>
        
        <div className="grid gap-10">
          {techCategories.map((category, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 border-b border-gray-100 dark:border-gray-800 pb-6 last:border-0">
              <h4 className="text-lg font-bold text-gray-500 dark:text-gray-400 w-32 flex-shrink-0">
                {category.name}:
              </h4>
              <div className="flex flex-wrap gap-3">
                {category.tools.map((tool, tIndex) => (
                  <span 
                    key={tIndex}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-default
                      ${tool.featured 
                        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 transform -rotate-2 hover:rotate-0 hover:scale-105' 
                        : 'bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary'
                      }
                    `}
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};