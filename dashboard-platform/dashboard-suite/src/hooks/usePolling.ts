import { useEffect, useState } from 'react';

const usePolling = (callback: () => void, interval: number) => {
    const [isPolling, setIsPolling] = useState(false);

    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (isPolling) {
            timer = setInterval(() => {
                callback();
            }, interval);
        }

        return () => {
            clearInterval(timer);
        };
    }, [isPolling, callback, interval]);

    const startPolling = () => setIsPolling(true);
    const stopPolling = () => setIsPolling(false);

    return { startPolling, stopPolling, isPolling };
};

export default usePolling;