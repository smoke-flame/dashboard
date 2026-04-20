import React, { FC, useState } from 'react';
import { AreaChart, Area, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from 'recharts';
import type { IHistoryItem } from "./types";
import CustomTooltip from "./Tooltip";

interface IProps {
    data: IHistoryItem[];
}

const Chart:FC<IProps> = ({data}) => {
    const [activeTooltipIndex, setActiveTooltipIndex] = useState(null);
    const onMouseMove = ({ activeTooltipIndex }) => setActiveTooltipIndex(activeTooltipIndex);
    const onMouseLeave = () => setActiveTooltipIndex(null);

    const CustomYAxisTick = ({ x, y, payload }) => (
        <text x={x} y={y} dy={16} fill="#333" fontSize={14} textAnchor="center">
            {payload.value}
        </text>
    );

    return (
        <ResponsiveContainer width="100%" height={400}>
            <AreaChart onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} responsive data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <defs>
                    <linearGradient id="colorvalue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#b8e7e7"/>
                        <stop offset="100%" stopColor="#ffffff"/>
                    </linearGradient>
                </defs>
                <YAxis
                    axisLine={false}
                    orientation="right"
                    color="#004d4d"
                    fontSize={16}
                    tickLine={false}
                    dataKey="priceUsd"
                    domain={['auto', 'auto']}
                    tick={CustomYAxisTick}
                />
                <Area
                    type="monotone"
                    dataKey="priceUsd"
                    stroke="#004d4d"
                    fillOpacity={1}
                    fill="url(#colorvalue)"
                />
                <Tooltip content={<CustomTooltip />} cursor={false} />
                {activeTooltipIndex && (
                    <ReferenceLine
                        y={data[activeTooltipIndex]?.priceUsd}
                        stroke="#65cccc"
                        strokeDasharray="3 3"
                    />
                )}
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default Chart;
