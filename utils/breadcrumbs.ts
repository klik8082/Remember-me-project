import { Location } from '../types/index';

export const resolveBreadcrumbs = (fullPathIds: string[], locations: Location[]): string => {
  const pathNames = fullPathIds.map((id) => {
    const loc = locations.find((l) => l.id === id);
    return `${loc?.emoji || '📁'} ${loc?.name || 'Unknown'}`;
  });
  return pathNames.join(' > ');
};

export const getBreadcrumbObjects = (fullPathIds: string[], locations: Location[]): (Location | undefined)[] => {
  return fullPathIds.map((id) => locations.find((l) => l.id === id));
};

export const navigateToBreadcrumb = (currentFullPath: string[], targetIndex: number): string => {
  if (targetIndex < 0 || targetIndex >= currentFullPath.length) {
    return 'root';
  }
  return currentFullPath[targetIndex];
};
