
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface ActivityData {
    date: string;
    count: number;
}

interface ActivityHeatmapProps {
    data: ActivityData[];
    width?: number;
}

const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({ data, width = 800 }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        // Clear previous chart
        d3.select(svgRef.current).selectAll('*').remove();

        const cellSize = 12;
        const cellPadding = 2;
        const height = (cellSize + cellPadding) * 7 + 40;

        // Get date range (last 365 days)
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 364);

        // Create full date range
        const dateRange: Date[] = [];
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
            dateRange.push(new Date(d));
        }

        // Create data map
        const dataMap = new Map(data.map(d => [d.date, d.count]));

        // Get max count for color scale
        const maxCount = d3.max(data, d => d.count) || 10;

        // Color scale
        const colorScale = d3.scaleSequential()
            .domain([0, maxCount])
            .interpolator(d3.interpolateBlues);

        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height);

        const g = svg.append('g')
            .attr('transform', 'translate(40, 20)');

        // Group dates by week
        const weeks: Date[][] = [];
        let currentWeek: Date[] = [];

        dateRange.forEach((date, i) => {
            const dayOfWeek = date.getDay();

            if (i === 0) {
                // Fill empty days at start of first week
                for (let j = 0; j < dayOfWeek; j++) {
                    currentWeek.push(new Date(0)); // Placeholder
                }
            }

            currentWeek.push(date);

            if (dayOfWeek === 6 || i === dateRange.length - 1) {
                weeks.push([...currentWeek]);
                currentWeek = [];
            }
        });

        // Draw cells
        weeks.forEach((week, weekIndex) => {
            week.forEach((date, dayIndex) => {
                if (date.getTime() === 0) return; // Skip placeholders

                const dateStr = date.toISOString().split('T')[0];
                const count = dataMap.get(dateStr) || 0;

                const rect = g.append('rect')
                    .attr('x', weekIndex * (cellSize + cellPadding))
                    .attr('y', dayIndex * (cellSize + cellPadding))
                    .attr('width', cellSize)
                    .attr('height', cellSize)
                    .attr('rx', 2)
                    .attr('fill', count > 0 ? colorScale(count) : '#EBEDF0')
                    .attr('stroke', '#fff')
                    .attr('stroke-width', 1)
                    .style('cursor', 'pointer');

                // Tooltip
                rect.on('mouseover', function (event) {
                    d3.select(this)
                        .attr('stroke', '#4A90E2')
                        .attr('stroke-width', 2);

                    // Create tooltip
                    const tooltip = g.append('g')
                        .attr('class', 'tooltip')
                        .attr('transform', `translate(${weekIndex * (cellSize + cellPadding) + cellSize / 2}, ${dayIndex * (cellSize + cellPadding) - 10})`);

                    tooltip.append('rect')
                        .attr('x', -40)
                        .attr('y', -25)
                        .attr('width', 80)
                        .attr('height', 20)
                        .attr('rx', 4)
                        .attr('fill', '#1F2937')
                        .attr('opacity', 0.9);

                    tooltip.append('text')
                        .attr('text-anchor', 'middle')
                        .attr('y', -12)
                        .attr('fill', 'white')
                        .attr('font-size', '10px')
                        .text(`${count} bài - ${date.toLocaleDateString('vi-VN')}`);
                })
                    .on('mouseout', function () {
                        d3.select(this)
                            .attr('stroke', '#fff')
                            .attr('stroke-width', 1);
                        g.selectAll('.tooltip').remove();
                    });
            });
        });

        // Add month labels
        const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
        let currentMonth = startDate.getMonth();
        let monthStartWeek = 0;

        weeks.forEach((week, weekIndex) => {
            const firstValidDate = week.find(d => d.getTime() !== 0);
            if (firstValidDate) {
                const month = firstValidDate.getMonth();
                if (month !== currentMonth && weekIndex > monthStartWeek + 2) {
                    g.append('text')
                        .attr('x', monthStartWeek * (cellSize + cellPadding))
                        .attr('y', -5)
                        .attr('font-size', '10px')
                        .attr('fill', '#6B7280')
                        .text(months[currentMonth]);

                    currentMonth = month;
                    monthStartWeek = weekIndex;
                }
            }
        });

        // Add day labels
        const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
        [1, 3, 5].forEach(day => {
            g.append('text')
                .attr('x', -30)
                .attr('y', day * (cellSize + cellPadding) + cellSize / 2)
                .attr('dy', '0.35em')
                .attr('font-size', '10px')
                .attr('fill', '#6B7280')
                .attr('text-anchor', 'end')
                .text(dayLabels[day]);
        });

        // Add legend
        const legend = svg.append('g')
            .attr('transform', `translate(${width - 200}, ${height - 20})`);

        legend.append('text')
            .attr('x', 0)
            .attr('y', 0)
            .attr('font-size', '10px')
            .attr('fill', '#6B7280')
            .text('Ít');

        const legendColors = [0, 0.25, 0.5, 0.75, 1].map(t => colorScale(maxCount * t));
        legendColors.forEach((color, i) => {
            legend.append('rect')
                .attr('x', 20 + i * 14)
                .attr('y', -9)
                .attr('width', 12)
                .attr('height', 12)
                .attr('rx', 2)
                .attr('fill', color);
        });

        legend.append('text')
            .attr('x', 90)
            .attr('y', 0)
            .attr('font-size', '10px')
            .attr('fill', '#6B7280')
            .text('Nhiều');

    }, [data, width]);

    return <svg ref={svgRef}></svg>;
};

export default ActivityHeatmap;
