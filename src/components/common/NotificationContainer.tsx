import { useUIStore } from '../../stores/uiStore';
import { X, AlertCircle, CheckCircle, InfoIcon, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils';

export default function NotificationContainer() {
  const { notifications, removeNotification } = useUIStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
      default:
        return <InfoIcon className="w-5 h-5" />;
    }
  };

  const getStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300';
      case 'error':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-300';
      case 'info':
      default:
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-md pointer-events-none">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={cn(
            'flex items-start gap-3 p-4 rounded-lg border pointer-events-auto animate-slide-in-down',
            getStyles(notif.type),
          )}
        >
          <div className="flex-shrink-0">{getIcon(notif.type)}</div>
          <div className="flex-1">
            <p className="text-sm font-medium">{notif.message}</p>
          </div>
          <button
            onClick={() => removeNotification(notif.id)}
            className="flex-shrink-0 hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
