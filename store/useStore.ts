import { create } from 'zustand';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { Location, Item, ActivityLog } from '../types/index';

interface AppState {
  locations: Location[];
  items: Item[];
  activityLogs: ActivityLog[];
  userId: string | null;
  isLoading: boolean;
  error: string | null;
  setLocations: (locations: Location[]) => void;
  setItems: (items: Item[]) => void;
  setActivityLogs: (logs: ActivityLog[]) => void;
  setUserId: (userId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setupRealtimeListeners: (userId: string) => () => void;
  teardownRealtimeListeners: () => void;
}

export const useStore = create<AppState>((set) => {
  let unsubscribeLocations: (() => void) | null = null;
  let unsubscribeItems: (() => void) | null = null;
  let unsubscribeLogs: (() => void) | null = null;

  return {
    locations: [],
    items: [],
    activityLogs: [],
    userId: null,
    isLoading: false,
    error: null,

    setLocations: (locations) => set({ locations }),
    setItems: (items) => set({ items }),
    setActivityLogs: (activityLogs) => set({ activityLogs }),
    setUserId: (userId) => set({ userId }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    setupRealtimeListeners: (userId: string) => {
      set({ userId, isLoading: true });

      const locationsQuery = query(
        collection(db, 'locations'),
        where('userId', '==', userId)
      );
      unsubscribeLocations = onSnapshot(
        locationsQuery,
        (snapshot) => {
          const locations = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as Location[];
          set({ locations });
        },
        (error) => {
          console.error('Error fetching locations:', error);
          set({ error: error.message });
        }
      );

      const itemsQuery = query(
        collection(db, 'items'),
        where('userId', '==', userId)
      );
      unsubscribeItems = onSnapshot(
        itemsQuery,
        (snapshot) => {
          const items = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              ...data,
              lastVerifiedAt: data.lastVerifiedAt?.toDate?.() || new Date(),
              nextVerificationDue: data.nextVerificationDue?.toDate?.() || new Date(),
              expirationDate: data.expirationDate?.toDate?.(),
            } as Item;
          });
          set({ items, isLoading: false });
        },
        (error) => {
          console.error('Error fetching items:', error);
          set({ error: error.message, isLoading: false });
        }
      );

      const logsQuery = query(
        collection(db, 'activity_log'),
        where('userId', '==', userId)
      );
      unsubscribeLogs = onSnapshot(
        logsQuery,
        (snapshot) => {
          const activityLogs = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as ActivityLog[];
          set({ activityLogs });
        },
        (error) => {
          console.error('Error fetching activity logs:', error);
          set({ error: error.message });
        }
      );

      return () => {
        unsubscribeLocations?.();
        unsubscribeItems?.();
        unsubscribeLogs?.();
      };
    },

    teardownRealtimeListeners: () => {
      unsubscribeLocations?.();
      unsubscribeItems?.();
      unsubscribeLogs?.();
      set({
        locations: [],
        items: [],
        activityLogs: [],
        userId: null,
      });
    },
  };
});
