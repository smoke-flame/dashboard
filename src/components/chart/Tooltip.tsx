import { format } from 'date-fns';
import type { FC } from "react";
import type { TooltipPayload } from "recharts";

interface IProps {
    active: boolean;
    payload: TooltipPayload;
}

const CustomTooltip: FC<IProps> = ({ active, payload }) => {
    if (!payload.length || !active) return
    const [item] = payload;

    return (
        <div className="custom-tooltip rounded-lg p-2 bg-[#3fbebe] text-white text-sm">
            <p className="label">{`Date: ${format(item.payload.date, 'dd/MM/yyyy HH:mm')}`}</p>
            <p className="intro">{`Price: $${Number(item.value).toFixed(2)}`}</p>
        </div>
    );

};

export default CustomTooltip;
