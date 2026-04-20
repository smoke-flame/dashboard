import React, {
    type FC,
    type ReactNode,
    useCallback,
    type MouseEvent,
    useEffect,
} from 'react';
import clsx from 'clsx';

interface IProps {
    show: boolean;
    children: ReactNode;
    onClose: () => void;
}
const Modal: FC<IProps> = ({ children, show, onClose }) => {
    const handleClickOut = useCallback(
        (e: MouseEvent) => {
            if (e.target === e.currentTarget) onClose();
        },
        [onClose],
    );

    useEffect(() => {
        show
            ? document.body.classList.add('overflow-hidden')
            : document.body.classList.remove('overflow-hidden');
    }, [show]);

    return (
        <div
            onClick={handleClickOut}
            className={clsx(
                'fixed inset-0 z-50 flex justify-center items-center bg-gray-900/40',
                !show && 'hidden',
            )}>

            <div className="min-w-[352px] bg-white rounded-lg flex flex-col h-fit justify-between p-6 pt-3">
                <button className="ml-auto mb-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
                            fill="black"/>
                    </svg>
                </button>
                <div>{children}</div>
            </div>
        </div>
    );
};

export default Modal;
