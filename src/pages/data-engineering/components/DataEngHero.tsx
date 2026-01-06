import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export const DataEngHero: React.FC = () => {
  const dataEngSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!dataEngSvgRef.current) return;

    const svg = d3.select(dataEngSvgRef.current);
    const width = dataEngSvgRef.current.clientWidth;
    const height = dataEngSvgRef.current.clientHeight;

    svg.selectAll('*').remove();

    // Simulation Data
    const nodeCount = 15;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 5 + 3,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      type: i % 3 === 0 ? 'source' : i % 3 === 1 ? 'process' : 'storage',
    }));

    const links = Array.from({ length: nodeCount - 1 }, (_, i) => ({
      source: i,
      target: (i + 1) % nodeCount,
    }));

    // Force Simulation
    const simulation = d3.forceSimulation(nodes as any)
      .force('charge', d3.forceManyBody().strength(-15))
      .force('link', d3.forceLink(links).strength(0.05).distance(60))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(10));

    // Draw Links
    const link = svg.append('g')
      .attr('stroke', '#3B82F6')
      .attr('stroke-opacity', 0.2)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', 1.5);

    // Draw Nodes
    const node = svg.append('g')
      .selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', d => d.r)
      .attr('fill', d => d.type === 'source' ? '#60A5FA' : d.type === 'process' ? '#3B82F6' : '#1D4ED8')
      .attr('stroke', '#fff')
      .attr('stroke-width', 1);

    // Add pulse animation
    node.append('animate')
       .attr('attributeName', 'r')
       .attr('values', (d:any) => `${d.r};${d.r * 1.5};${d.r}`)
       .attr('dur', '2s')
       .attr('repeatCount', 'indefinite')
       .attr('begin', (d:any) => `${Math.random() * 2}s`);

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y);
    });

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute -top-24 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="md:w-1/2 mb-10 md:mb-0 pr-0 md:pr-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Data Engineering & <br />
            <span className="text-primary">Analytics Infrastructure</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
            Transform data chaos into decision-enabling clarity with pipelines that process millions of records while you sleep.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-md transition-all hover:shadow-lg hover:-translate-y-0.5">
              Start Building
            </button>
            <button className="bg-transparent border border-gray-300 dark:border-gray-600 hover:border-primary text-gray-700 dark:text-gray-200 font-semibold py-3 px-6 rounded-md transition-all hover:bg-gray-100 dark:hover:bg-gray-800">
              View Pricing
            </button>
          </div>
        </div>

        {/* Interactive Viz */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="w-full h-64 md:h-80 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 rounded-lg shadow-xl flex items-center justify-center relative overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* D3 Canvas */}
            <svg 
              ref={dataEngSvgRef} 
              className="absolute inset-0 w-full h-full cursor-crosshair opacity-70 hover:opacity-100 transition-opacity"
            />
            <div className="absolute bottom-4 left-4 bg-background-dark/80 backdrop-blur px-3 py-1 rounded text-xs text-blue-200 border border-blue-900 pointer-events-none">
              Live Network Topology
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};