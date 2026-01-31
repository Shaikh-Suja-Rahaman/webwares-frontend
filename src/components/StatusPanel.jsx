import { useEffect, useState } from 'react';
import { apiEvents } from '../api/axios';
import { clsx } from 'clsx';

export default function StatusPanel() {
    const [logs, setLogs] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleResponse = (event) => {
            setLogs((prev) => [event.detail, ...prev].slice(0, 50)); // Keep last 50
            if (event.detail.isError) setIsOpen(true); // Auto-open on error
        };

        apiEvents.addEventListener('response', handleResponse);
        return () => apiEvents.removeEventListener('response', handleResponse);
    }, []);

    return (
        <div className={clsx("fixed bottom-0 right-0 w-96 bg-white border-l border-t shadow-lg transition-transform duration-300 flex flex-col z-50",
            isOpen ? "translate-y-0" : "translate-y-[calc(100%-40px)]"
        )} style={{ maxHeight: '80vh' }}>
            <div
                className="bg-gray-800 text-white p-2 cursor-pointer flex justify-between items-center"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="font-bold">API Logs ({logs.length})</span>
                <span>{isOpen ? '▼' : '▲'}</span>
            </div>
            <div className="flex-1 overflow-auto p-2 space-y-2 bg-gray-50">
                {logs.map((log, i) => (
                    <div key={i} className={clsx("text-xs p-2 rounded border", log.isError ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200")}>
                        <div className="flex justify-between font-bold">
                            <span>{log.method} {log.url}</span>
                            <span>{log.status}</span>
                        </div>
                        <div className="text-gray-500 mt-1">{log.timestamp}</div>
                        <pre className="mt-1 overflow-x-auto whitespace-pre-wrap max-h-32 text-[10px] text-gray-700">
                            {JSON.stringify(log.data, null, 2)}
                        </pre>
                    </div>
                ))}
                {logs.length === 0 && <div className="text-gray-400 text-center p-4">No requests yet</div>}
            </div>
            <div className="p-2 border-t flex justify-between">
                <button onClick={() => setLogs([])} className="text-xs text-red-600 underline">Clear Logs</button>
            </div>
        </div>
    );
}
