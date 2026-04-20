import React from 'react';
import { format } from 'date-fns';
const CustomTooltip = ({ active, payload }) => {
    if(!payload.length || !active) return
    const [item] = payload;

    return (
        <div className="custom-tooltip rounded-lg p-2 bg-[#3fbebe] text-white text-sm">
            <p className="label">{`Date: ${format(item.payload.date, 'dd/MM/yyyy HH:mm')}`}</p>
            <p className="intro">{`Price: $${item.value.toFixed(2)}`}</p>
        </div>
    );

};

export default CustomTooltip;
