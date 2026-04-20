import React, { type ButtonHTMLAttributes, forwardRef, type ForwardRefRenderFunction } from 'react';
import clsx from 'clsx';

const Button: ForwardRefRenderFunction<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>> = (
    { type = 'button', children, className, ...rest },
    ref,
) => {
    return (
        <button
            ref={ref}
            {...rest}
            className={clsx(
                className,
                'disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer inline-block text-center items-center p-3 relative duration-200 bg-main font-medium text-white rounded-md',
            )}>
            {children}
        </button>
    );
};

export default forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(Button);
