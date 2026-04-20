import React, {
    forwardRef,
    type ForwardRefRenderFunction,
    type InputHTMLAttributes,
} from 'react';
import clsx from 'clsx';
interface IProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    wrapperClassName?: string;
}

const Input: ForwardRefRenderFunction<HTMLInputElement, IProps> = (
    {
        label,
        className,
        wrapperClassName,
        ...rest
    },
    ref,
) => {

    return (
        <div
            className={clsx(
                wrapperClassName,
                'relative bg-indigo-50 py-2 px-3 w-full rounded-md flex items-center gap-2.5',
                rest.disabled && 'cursor-not-allowed',
            )}>
            <input
                id={label}
                {...rest}
                ref={ref}
                type="text"
                className={clsx(
                    className,
                    'text-right cursor-pointer w-full block text-base disabled:pointer-events-none disabled:bg-gray-200 outline-none border-b border-b-black/20',
                )}
            />
            {label && <label htmlFor={label} className="text-secondary text-sm md:text-sm font-bold">{label}</label>}
        </div>
    );
};

export default forwardRef<HTMLInputElement, IProps>(Input);
