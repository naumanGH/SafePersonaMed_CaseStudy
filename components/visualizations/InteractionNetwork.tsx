import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { PatientCase } from '../../types';

interface InteractionNetworkProps {
  patient: PatientCase;
}

export const InteractionNetwork: React.FC<InteractionNetworkProps> = ({ patient }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = 400; // Fixed height
    
    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
        .attr("width", "100%")
        .attr("height", height)
        .attr("viewBox", [0, 0, width, height]);

    // 1. Prepare Nodes: All predicted drugs
    // We classify them: Correct (Green), Extra (Yellow)
    
    const allDrugs = new Set([
        ...patient.lists.correct, 
        ...patient.lists.extra, 
        ...patient.lists.missed
    ]);

    const nodes = Array.from(allDrugs).map(id => {
        let group = 'neutral';
        if (patient.lists.correct.includes(id)) group = 'correct';
        else if (patient.lists.extra.includes(id)) group = 'extra';
        else if (patient.lists.missed.includes(id)) group = 'missed';
        return { id, group };
    });

    // 2. Prepare Links: From safety array
    const links = patient.safety.map(s => ({
        source: s.drug_1,
        target: s.drug_2,
        severity: s.severity
    })).filter(l => allDrugs.has(l.source) && allDrugs.has(l.target));

    // Simulation
    const simulation = d3.forceSimulation(nodes as any)
        .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
        .force("charge", d3.forceManyBody().strength(-200))
        .force("center", d3.forceCenter(width / 2, height / 2))
        .force("collide", d3.forceCollide().radius(25));

    // Draw Lines (Interactions)
    const link = svg.append("g")
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("stroke-width", d => d.severity === 'Major' ? 3 : d.severity === 'Moderate' ? 2 : 1)
        .attr("stroke", d => d.severity === 'Major' ? '#ef4444' : d.severity === 'Moderate' ? '#f59e0b' : '#94a3b8');

    // Draw Nodes (Drugs)
    const node = svg.append("g")
        .selectAll("g")
        .data(nodes)
        .join("g")
        .call(d3.drag<any, any>()
            .on("start", dragstarted)
            .on("drag", dragged)
            .on("end", dragended));

    // Node Circles
    node.append("circle")
        .attr("r", 18)
        .attr("fill", d => {
            if (d.group === 'correct') return '#d1fae5'; // green-100
            if (d.group === 'extra') return '#fef3c7'; // amber-100
            if (d.group === 'missed') return '#ffe4e6'; // rose-100
            return '#f1f5f9';
        })
        .attr("stroke", d => {
            if (d.group === 'correct') return '#10b981';
            if (d.group === 'extra') return '#f59e0b';
            if (d.group === 'missed') return '#f43f5e';
            return '#cbd5e1';
        })
        .attr("stroke-width", 2);

    // Node Labels
    node.append("text")
        .text(d => d.id)
        .attr("text-anchor", "middle")
        .attr("dy", ".35em")
        .attr("font-size", "10px")
        .attr("fill", "#334155")
        .attr("font-weight", "600");

    // Simulation Tick
    simulation.on("tick", () => {
        link
            .attr("x1", (d: any) => d.source.x)
            .attr("y1", (d: any) => d.source.y)
            .attr("x2", (d: any) => d.target.x)
            .attr("y2", (d: any) => d.target.y);

        node
            .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any, d: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }

    function dragged(event: any, d: any) {
        d.fx = event.x;
        d.fy = event.y;
    }

    function dragended(event: any, d: any) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }

    // Legend
    const legendData = [
        { label: 'Correct', color: '#10b981' },
        { label: 'Extra', color: '#f59e0b' },
        { label: 'Missed', color: '#f43f5e' },
    ];

    const legend = svg.append("g")
        .attr("transform", "translate(20, 20)");

    // Add background card for legend
    legend.append("rect")
        .attr("width", 80)
        .attr("height", 75)
        .attr("fill", "rgba(255, 255, 255, 0.95)")
        .attr("stroke", "#e2e8f0")
        .attr("stroke-width", 1)
        .attr("rx", 6)
        .attr("x", -10)
        .attr("y", -10);

    legendData.forEach((item, i) => {
        const g = legend.append("g").attr("transform", `translate(0, ${i * 22})`);
        g.append("rect").attr("width", 12).attr("height", 12).attr("fill", item.color).attr("rx", 2);
        g.append("text").attr("x", 20).attr("y", 10).text(item.label).attr("font-size", "12px").attr("fill", "#475569").style("font-weight", "500");
    });

  }, [patient]);

  return (
    <div className="w-full relative bg-white rounded-xl overflow-hidden border border-slate-200">
        <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-lg shadow-sm text-xs text-slate-500 z-10 backdrop-blur-sm">
            Drag nodes to rearrange
        </div>
        <svg ref={svgRef} className="w-full h-[400px] cursor-move"></svg>
    </div>
  );
};
