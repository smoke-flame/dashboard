import type { FC } from 'react';
import { useState } from 'react';
import {
    Area,
    AreaChart,
    type MouseHandlerDataParam,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    YAxis
} from 'recharts';
import type { YAxisTickContentProps } from "recharts/types/util/types";
import CustomTooltip from "./Tooltip";
import type { IHistoryItem } from "@modules/dashboard";

interface IProps {
    data: IHistoryItem[];
}

const Chart: FC<IProps> = ({ data }) => {
    const [activeTooltipIndex, setActiveTooltipIndex] = useState<null | number>(null);
    const onMouseMove = ({ activeTooltipIndex }: MouseHandlerDataParam) => setActiveTooltipIndex(Number(activeTooltipIndex));
    const onMouseLeave = () => setActiveTooltipIndex(null);

    const CustomYAxisTick: FC<YAxisTickContentProps> = ({ x, y, payload }) => (
        <text x={x} y={y} dy={16} fill="#333" fontSize={14}>
            {payload.value}
        </text>
    );

    return (
        <ResponsiveContainer width="100%" height={400}>
            <AreaChart onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} responsive data={data}
                       margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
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
                    tick={(props) => <CustomYAxisTick {...props} />}
                />
                <Area
                    type="monotone"
                    dataKey="priceUsd"
                    stroke="#004d4d"
                    fillOpacity={1}
                    fill="url(#colorvalue)"
                />
                <Tooltip content={(props) => <CustomTooltip {...props}/>} cursor={false}/>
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
