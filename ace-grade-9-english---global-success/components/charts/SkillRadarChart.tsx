
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface SkillData {
    skill: string;
    score: number;
    maxScore: number;
}

interface SkillRadarChartProps {
    data: SkillData[];
    size?: number;
}

const SkillRadarChart: React.FC<SkillRadarChartProps> = ({ data, size = 300 }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current || !data || data.length === 0) return;

        // Clear previous chart
        d3.select(svgRef.current).selectAll('*').remove();

        const margin = { top: 40, right: 40, bottom: 40, left: 40 };
        const width = size - margin.left - margin.right;
        const height = size - margin.top - margin.bottom;
        const radius = Math.min(width, height) / 2;

        const svg = d3.select(svgRef.current)
            .attr('width', size)
            .attr('height', size);

        const g = svg.append('g')
            .attr('transform', `translate(${size / 2},${size / 2})`);

        // Number of axes
        const allAxis = data.map(d => d.skill);
        const total = allAxis.length;
        const angleSlice = (Math.PI * 2) / total;

        // Scale for radius
        const rScale = d3.scaleLinear()
            .domain([0, 100])
            .range([0, radius]);

        // Draw circular grid
        const levels = 5;
        for (let i = 1; i <= levels; i++) {
            const levelFactor = radius * (i / levels);

            g.append('circle')
                .attr('r', levelFactor)
                .attr('fill', 'none')
                .attr('stroke', '#E5E7EB')
                .attr('stroke-width', 1);

            // Add level labels
            if (i < levels) {
                g.append('text')
                    .attr('x', 5)
                    .attr('y', -levelFactor)
                    .attr('fill', '#9CA3AF')
                    .attr('font-size', '10px')
                    .text(`${(i / levels) * 100}`);
            }
        }

        // Draw axes
        const axis = g.selectAll('.axis')
            .data(allAxis)
            .enter()
            .append('g')
            .attr('class', 'axis');

        axis.append('line')
            .attr('x1', 0)
            .attr('y1', 0)
            .attr('x2', (d, i) => rScale(100) * Math.cos(angleSlice * i - Math.PI / 2))
            .attr('y2', (d, i) => rScale(100) * Math.sin(angleSlice * i - Math.PI / 2))
            .attr('stroke', '#D1D5DB')
            .attr('stroke-width', 1);

        // Add axis labels
        axis.append('text')
            .attr('class', 'legend')
            .attr('text-anchor', 'middle')
            .attr('dy', '0.35em')
            .attr('x', (d, i) => (rScale(100) + 20) * Math.cos(angleSlice * i - Math.PI / 2))
            .attr('y', (d, i) => (rScale(100) + 20) * Math.sin(angleSlice * i - Math.PI / 2))
            .attr('font-size', '12px')
            .attr('font-weight', '600')
            .attr('fill', '#374151')
            .text(d => d);

        // Prepare data for the area
        const radarData = data.map((d, i) => ({
            skill: d.skill,
            value: (d.score / d.maxScore) * 100,
            angle: angleSlice * i - Math.PI / 2,
        }));

        // Create radar area
        const radarLine = d3.lineRadial<typeof radarData[0]>()
            .angle(d => d.angle)
            .radius(d => rScale(d.value))
            .curve(d3.curveLinearClosed);

        // Draw the filled area
        g.append('path')
            .datum(radarData)
            .attr('d', radarLine)
            .attr('fill', '#4A90E2')
            .attr('fill-opacity', 0.3)
            .attr('stroke', '#4A90E2')
            .attr('stroke-width', 2);

        // Draw data points
        g.selectAll('.radarCircle')
            .data(radarData)
            .enter()
            .append('circle')
            .attr('class', 'radarCircle')
            .attr('r', 4)
            .attr('cx', d => rScale(d.value) * Math.cos(d.angle))
            .attr('cy', d => rScale(d.value) * Math.sin(d.angle))
            .attr('fill', '#4A90E2')
            .attr('stroke', 'white')
            .attr('stroke-width', 2)
            .style('cursor', 'pointer')
            .on('mouseover', function (event, d) {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .attr('r', 6);
            })
            .on('mouseout', function () {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .attr('r', 4);
            });

    }, [data, size]);

    return (
        <div className="flex flex-col items-center">
            <svg ref={svgRef}></svg>
            <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">Điểm trung bình: {Math.round(data.reduce((acc, d) => acc + (d.score / d.maxScore) * 100, 0) / data.length)}%</p>
            </div>
        </div>
    );
};

export default SkillRadarChart;
