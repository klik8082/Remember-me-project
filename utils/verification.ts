import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { Item } from '../types/index';

type Frequency = 'Low' | 'Medium' | 'High';

export const calculateNextDue = (frequency: Frequency): Date => {
  const now = new Date();
  const nextDate = new Date(now);

  if (frequency === 'High') {
    nextDate.setMonth(nextDate.getMonth() + 3);
  } else if (frequency === 'Medium') {
    nextDate.setMonth(nextDate.getMonth() + 6);
  } else {
    nextDate.setFullYear(nextDate.getFullYear() + 1);
  }

  return nextDate;
};

export const verifyItem = async (itemId: string, frequency: Frequency): Promise<void> => {
  try {
    const nextDate = calculateNextDue(frequency);
    const itemRef = doc(db, 'items', itemId);
    await updateDoc(itemRef, {
      lastVerifiedAt: new Date(),
      nextVerificationDue: nextDate,
    });
  } catch (error) {
    console.error('Error verifying item:', error);
    throw error;
  }
};

export const getItemsDueForVerification = (items: Item[]): Item[] => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return items.filter((item) => {
    const dueDate = new Date(item.nextVerificationDue);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate <= now;
  });
};

export const getItemsExpiringSoon = (items: Item[]): Item[] => {
  const now = new Date();
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  return items.filter((item) => {
    if (!item.expirationDate) return false;
    return item.expirationDate >= now && item.expirationDate <= thirtyDaysFromNow;
  });
};
