import { ActivityLog } from '../types/index';

export const getMarkedDates = (logs: ActivityLog[]): Record<string, any> => {
  const marked: Record<string, any> = {};
  logs.forEach((log) => {
    if (!marked[log.date]) {
      marked[log.date] = {
        marked: true,
        dotColor: 'blue',
        dots: [],
      };
    }
    const dotColor = log.type === 'added' ? 'green' : log.type === 'removed' ? 'red' : 'orange';
    marked[log.date].dots.push({ color: dotColor });
  });
  return marked;
};

export const getLogsForDate = (logs: ActivityLog[], dateStr: string): ActivityLog[] => {
  return logs.filter((log) => log.date === dateStr);
};

export const groupLogsByDate = (logs: ActivityLog[]): Record<string, ActivityLog[]> => {
  const grouped: Record<string, ActivityLog[]> = {};
  logs.forEach((log) => {
    if (!grouped[log.date]) {
      grouped[log.date] = [];
    }
    grouped[log.date].push(log);
  });
  return Object.keys(grouped)
    .sort()
    .reverse()
    .reduce((acc, date) => {
      acc[date] = grouped[date];
      return acc;
    }, {} as Record<string, ActivityLog[]>);
};

export const formatDateString = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00Z');
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
