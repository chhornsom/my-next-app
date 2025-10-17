import { ReactNode } from 'react';

interface AlertMessageProps {
    message: string;
    type?: 'success' | 'error' | 'info';
}

export default function AlertMessage({ message, type = 'info' }: AlertMessageProps) {
    const alertStyles = {
        success: 'bg-green-100 text-green-800 border-green-500',
        error: 'bg-red-100 text-red-800 border-red-500',
        info: 'bg-blue-100 text-blue-800 border-blue-500',
    };

    return (
        <div className={`p-4 rounded-lg border-l-4 ${alertStyles[type]}`}>
            <p>{message}</p>
        </div>
    );
}