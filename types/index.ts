export interface Location {
  id: string;
  name: string;
  emoji: string;
  parentId: string | 'root';
  fullPath: string[];
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Item {
  id: string;
  name: string;
  locationId: string;
  hashtags: string[];
  frequency: 'Low' | 'Medium' | 'High';
  lastVerifiedAt: Date;
  nextVerificationDue: Date;
  expirationDate?: Date;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ActivityLog {
  id: string;
  date: string;
  type: 'added' | 'removed' | 'relocated';
  itemId: string;
  itemName: string;
  locationName: string;
  userId: string;
  createdAt?: Date;
}

export interface Notification {
  id: string;
  itemId: string;
  itemName: string;
  locationName: string;
  dueDate: Date;
  frequency: 'Low' | 'Medium' | 'High';
  isRead: boolean;
  userId: string;
}
