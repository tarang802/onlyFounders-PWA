"use client";

import { useEffect, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { useFeedback } from './hooks/use-feedback';

export default function NotificationManager() {
    const [permission, setPermission] = useState<NotificationPermission>('default');
    const [isSupported, setIsSupported] = useState(false);
    const { trigger } = useFeedback();

    useEffect(() => {
        if (typeof window !== 'undefined' && 'Notification' in window) {
            setIsSupported(true);
            setPermission(Notification.permission);
        }
    }, []);

    const requestPermission = async () => {
        if (!isSupported) return;

        trigger('click');
        try {
            const result = await Notification.requestPermission();
            setPermission(result);
            if (result === 'granted') {
                trigger('success');
                new Notification('OnlyFounders', {
                    body: 'Notifications enabled! You will now receive updates.',
                    icon: '/icons/icon-192x192.png'
                });
            } else {
                trigger('error');
            }
        } catch (error) {
            console.error('Error requesting permission:', error);
            trigger('error');
        }
    };

    if (!isSupported) return null;

    // Don't show if already granted (or maybe show a small indicator instead)
    if (permission === 'granted') {
        return null;
    }

    return (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-2xl max-w-sm flex flex-col gap-3">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                        <Bell size={20} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-white text-sm">Enable Notifications</h3>
                        <p className="text-xs text-gray-400 mt-1">
                            Get instant updates about new founders and matches.
                        </p>
                    </div>
                </div>
                <div className="flex gap-2 mt-2">
                    <button
                        onClick={() => setIsSupported(false)} // Dismiss for session
                        className="flex-1 px-3 py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                    >
                        Later
                    </button>
                    <button
                        onClick={requestPermission}
                        className="flex-1 px-3 py-2 text-xs font-medium bg-white text-black hover:bg-gray-200 transition-colors rounded-lg shadow-sm active:scale-95"
                    >
                        Enable
                    </button>
                </div>
            </div>
        </div>
    );
}
