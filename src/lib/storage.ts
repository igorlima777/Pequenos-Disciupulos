import { ParentProfile, ChildProfile, DiaryEntry, Letter, Prayer } from '../types';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { doc, getDoc, setDoc, getDocs, collection, deleteDoc, writeBatch } from 'firebase/firestore';
import { PRE_GENERATED_PRAYERS } from '../predefinedPrayers';

const PARENT_STORAGE_KEY = 'pequenos_discipulos_parent';
const CHILDREN_STORAGE_KEY = 'pequenos_discipulos_children';
const SELECTED_CHILD_ID_KEY = 'pequenos_discipulos_selected_id';
const DIARY_STORAGE_KEY = 'pequenos_discipulos_diary_entries';
const LETTERS_STORAGE_KEY = 'pequenos_discipulos_letters_to_jesus';

// Helper to remove undefined properties recursively before saving to Firestore
function cleanObject<T>(obj: T): T {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => cleanObject(item)) as any;
  }
  if (typeof obj === 'object') {
    const cleaned: any = {};
    for (const key of Object.keys(obj)) {
      const val = (obj as any)[key];
      if (val !== undefined) {
        cleaned[key] = cleanObject(val);
      }
    }
    return cleaned;
  }
  return obj;
}

// Initial dummy profiles for immediate demonstration
const INITIAL_PARENT: ParentProfile = {
  name: 'Mariana Lima',
  email: 'lima.igor0798@gmail.com',
  createdAt: new Date().toISOString(), // Created today
  subscriptionStatus: 'free_trial',
  trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
  shareCode: 'DISC-798-XYZ'
};

const INITIAL_CHILDREN: ChildProfile[] = [
  {
    id: 'child-1',
    name: 'Lucas',
    age: 4,
    avatar: '👦',
    points: 120,
    level: 2,
    completedChallenges: ['chall-1'],
    unlockedMedals: ['medal-1'],
    completedStories: ['story-1'],
    completedBibleChapters: ['chap-1'],
    completedJourneyNodes: ['node-1', 'node-2']
  },
  {
    id: 'child-2',
    name: 'Isabela',
    age: 8,
    avatar: '👧',
    points: 310,
    level: 4,
    completedChallenges: ['chall-1', 'chall-4'],
    unlockedMedals: ['medal-1', 'medal-2'],
    completedStories: ['story-2', 'story-3'],
    completedBibleChapters: ['chap-1', 'chap-2'],
    completedJourneyNodes: ['node-1', 'node-2', 'node-3', 'node-4']
  }
];

// --- CORE CLOUD SYNCHRONIZER ENGINE ---
export async function syncFirestoreToLocal(uid: string, displayName: string | null, email: string | null) {
  try {
    const parentDocRef = doc(db, 'parents', uid);
    const parentDoc = await getDoc(parentDocRef);
    
    let parentData: ParentProfile;
    
    if (!parentDoc.exists()) {
      // Initialize parent record in firestore
      parentData = {
        name: displayName || 'Mariana Lima',
        email: email || 'lima.igor0798@gmail.com',
        createdAt: new Date().toISOString(),
        subscriptionStatus: 'free_trial',
        trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        shareCode: 'DISC-' + uid.slice(0, 4).toUpperCase() + '-' + Math.floor(100 + Math.random() * 900)
      };
      await setDoc(parentDocRef, cleanObject(parentData));
      
      // Seed default children profiles as well
      const batch = writeBatch(db);
      for (const kid of INITIAL_CHILDREN) {
        const kidDocRef = doc(db, 'parents', uid, 'children', kid.id);
        batch.set(kidDocRef, cleanObject(kid));
      }
      await batch.commit();
    } else {
      parentData = parentDoc.data() as ParentProfile;
    }
    
    // Save to local cache
    localStorage.setItem(PARENT_STORAGE_KEY, JSON.stringify(parentData));
    
    // Fetch children from Firestore
    const kidsSnap = await getDocs(collection(db, 'parents', uid, 'children'));
    const childrenList: ChildProfile[] = [];
    kidsSnap.forEach(docSnap => {
      const kid = docSnap.data() as ChildProfile;
      if (kid && kid.name && kid.name.trim() !== '' && kid.name.trim() !== '-') {
        childrenList.push(kid);
      }
    });
    
    // If we have children, save to local cache
    if (childrenList.length > 0) {
      localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(childrenList));
    } else {
      localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(INITIAL_CHILDREN));
      // Write initial kids to firestore so we never have empty states
      const batch = writeBatch(db);
      for (const kid of INITIAL_CHILDREN) {
        batch.set(doc(db, 'parents', uid, 'children', kid.id), cleanObject(kid));
      }
      await batch.commit();
    }

    // 1. Seed global predefined prayers in a single non-blocking check
    try {
      const seedCheckDoc = await getDoc(doc(db, 'predefined_prayers', 'predefined-manha-1'));
      if (!seedCheckDoc.exists()) {
        console.log("Seeding 120 predefined prayers into Firestore database...");
        const seedBatch = writeBatch(db);
        Object.keys(PRE_GENERATED_PRAYERS).forEach(category => {
          const list = PRE_GENERATED_PRAYERS[category];
          list.forEach((p, idx) => {
            const prayerId = `predefined-${category}-${idx + 1}`;
            const ref = doc(db, 'predefined_prayers', prayerId);
            seedBatch.set(ref, cleanObject({
              id: prayerId,
              ...p
            }));
          });
        });
        await seedBatch.commit();
        console.log("Predefined prayers seeded successfully!");
      }
    } catch (seedErr) {
      console.error("Non-blocking error seeding predefined prayers:", seedErr);
    }
    
    // Fetch all diaryEntries, letters and customPrayers nested under children and cache them
    const diaryEntriesAll: DiaryEntry[] = [];
    const lettersAll: Letter[] = [];
    const kidsToFetch = childrenList.length > 0 ? childrenList : INITIAL_CHILDREN;
    
    for (const kid of kidsToFetch) {
      const diarySnap = await getDocs(collection(db, 'parents', uid, 'children', kid.id, 'diaryEntries'));
      diarySnap.forEach(snap => {
        diaryEntriesAll.push(snap.data() as DiaryEntry);
      });
      
      const lettersSnap = await getDocs(collection(db, 'parents', uid, 'children', kid.id, 'letters'));
      lettersSnap.forEach(snap => {
        lettersAll.push(snap.data() as Letter);
      });

      // Synchronize child custom prayers
      try {
        const customPrayersSnap = await getDocs(collection(db, 'parents', uid, 'children', kid.id, 'customPrayers'));
        const kidCustomPrayers: Prayer[] = [];
        customPrayersSnap.forEach(snap => {
          kidCustomPrayers.push(snap.data() as Prayer);
        });

        const customPrayersByCat: Record<string, Prayer[]> = {};
        kidCustomPrayers.forEach(p => {
          if (!customPrayersByCat[p.category]) {
            customPrayersByCat[p.category] = [];
          }
          customPrayersByCat[p.category].push(p);
        });
        localStorage.setItem(`custom_prayers_${kid.id}`, JSON.stringify(customPrayersByCat));
      } catch (customErr) {
        console.error(`Error loading custom prayers for child ${kid.id}:`, customErr);
      }

      // Synchronize child favorite prayers (favoritos)
      try {
        const favoritePrayersSnap = await getDocs(collection(db, 'parents', uid, 'children', kid.id, 'favoritePrayers'));
        const kidFavorites: Prayer[] = [];
        favoritePrayersSnap.forEach(snap => {
          kidFavorites.push(snap.data() as Prayer);
        });

        // 1. Store full list of favorite prayers
        localStorage.setItem(`favorite_prayers_list_${kid.id}`, JSON.stringify(kidFavorites));

        // 2. Derive simple record { [id]: true } for quick UI lookup
        const likedPrayersRecord: Record<string, boolean> = {};
        kidFavorites.forEach(p => {
          likedPrayersRecord[p.id] = true;
        });
        localStorage.setItem(`liked_prayers_${kid.id}`, JSON.stringify(likedPrayersRecord));
      } catch (favErr) {
        console.error(`Error loading favorite prayers for child ${kid.id}:`, favErr);
      }
    }
    
    localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(diaryEntriesAll));
    localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(lettersAll));
    
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `parents/${uid}`);
  }
}

export function getParent(): ParentProfile | null {
  const data = localStorage.getItem(PARENT_STORAGE_KEY);
  if (!data) return null;
  return JSON.parse(data);
}

export function saveParent(parent: ParentProfile) {
  localStorage.setItem(PARENT_STORAGE_KEY, JSON.stringify(parent));
  
  if (auth.currentUser) {
    const path = `parents/${auth.currentUser.uid}`;
    setDoc(doc(db, 'parents', auth.currentUser.uid), cleanObject(parent)).catch(err => {
      handleFirestoreError(err, OperationType.WRITE, path);
    });
  }
}

export function clearSession() {
  localStorage.removeItem(PARENT_STORAGE_KEY);
  localStorage.removeItem(CHILDREN_STORAGE_KEY);
  localStorage.removeItem(SELECTED_CHILD_ID_KEY);
  localStorage.removeItem(DIARY_STORAGE_KEY);
  localStorage.removeItem(LETTERS_STORAGE_KEY);
  localStorage.removeItem('pequenos_discipulos_auth');
}

export function getChildren(parentId?: string): ChildProfile[] {
  const data = localStorage.getItem(CHILDREN_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(INITIAL_CHILDREN));
    return INITIAL_CHILDREN;
  }
  try {
    const rawList = JSON.parse(data) as ChildProfile[];
    return rawList.filter(kid => kid && kid.name && kid.name.trim() !== '' && kid.name.trim() !== '-');
  } catch (e) {
    return INITIAL_CHILDREN;
  }
}

export function saveChildren(children: ChildProfile[]) {
  localStorage.setItem(CHILDREN_STORAGE_KEY, JSON.stringify(children));
  
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    // Save all active children
    for (const kid of children) {
      const path = `parents/${uid}/children/${kid.id}`;
      setDoc(doc(db, 'parents', uid, 'children', kid.id), cleanObject(kid)).catch(err => {
        handleFirestoreError(err, OperationType.WRITE, path);
      });
    }
    
    // Check if any children were deleted and remove them from Firestore
    getDocs(collection(db, 'parents', uid, 'children')).then(snap => {
      snap.forEach(docSnap => {
        const id = docSnap.id;
        if (!children.some(k => k.id === id)) {
          const path = `parents/${uid}/children/${id}`;
          deleteDoc(doc(db, 'parents', uid, 'children', id)).catch(err => {
            handleFirestoreError(err, OperationType.DELETE, path);
          });
        }
      });
    }).catch(err => {
      handleFirestoreError(err, OperationType.GET, `parents/${uid}/children`);
    });
  }
}

export function getSelectedChildId(): string | null {
  const id = localStorage.getItem(SELECTED_CHILD_ID_KEY);
  if (id) return id;
  const kids = getChildren();
  if (kids.length > 0) {
    localStorage.setItem(SELECTED_CHILD_ID_KEY, kids[0].id);
    return kids[0].id;
  }
  return null;
}

export function setSelectedChildId(id: string) {
  localStorage.setItem(SELECTED_CHILD_ID_KEY, id);
}

// Diary
export function getDiaryEntries(childId: string): DiaryEntry[] {
  const data = localStorage.getItem(DIARY_STORAGE_KEY);
  if (!data) return [];
  const entries: DiaryEntry[] = JSON.parse(data);
  return entries.filter(e => e.childId === childId).sort((a,b) => b.id.localeCompare(a.id));
}

export function addDiaryEntry(entry: Omit<DiaryEntry, 'id'>): DiaryEntry {
  const data = localStorage.getItem(DIARY_STORAGE_KEY);
  const entries: DiaryEntry[] = data ? JSON.parse(data) : [];
  const newEntry: DiaryEntry = {
    ...entry,
    id: 'diary-' + Date.now().toString()
  };
  entries.push(newEntry);
  localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(entries));
  
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const path = `parents/${uid}/children/${entry.childId}/diaryEntries/${newEntry.id}`;
    setDoc(doc(db, 'parents', uid, 'children', entry.childId, 'diaryEntries', newEntry.id), cleanObject(newEntry)).catch(err => {
      handleFirestoreError(err, OperationType.WRITE, path);
    });
  }
  
  return newEntry;
}

// Letters
export function getLetters(childId: string): Letter[] {
  const data = localStorage.getItem(LETTERS_STORAGE_KEY);
  if (!data) return [];
  const letters: Letter[] = JSON.parse(data);
  return letters.filter(l => l.childId === childId).sort((a,b) => b.id.localeCompare(a.id));
}

export function addLetter(letter: Omit<Letter, 'id' | 'isListenedByParent'>): Letter {
  const data = localStorage.getItem(LETTERS_STORAGE_KEY);
  const letters: Letter[] = data ? JSON.parse(data) : [];
  const newLetter: Letter = {
    ...letter,
    id: 'letter-' + Date.now().toString(),
    isListenedByParent: false
  };
  letters.push(newLetter);
  localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(letters));
  
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const path = `parents/${uid}/children/${letter.childId}/letters/${newLetter.id}`;
    setDoc(doc(db, 'parents', uid, 'children', letter.childId, 'letters', newLetter.id), cleanObject(newLetter)).catch(err => {
      handleFirestoreError(err, OperationType.WRITE, path);
    });
  }
  
  return newLetter;
}

export function markLetterAsRead(letterId: string) {
  const data = localStorage.getItem(LETTERS_STORAGE_KEY);
  if (!data) return;
  const letters: Letter[] = JSON.parse(data);
  const updated = letters.map(l => l.id === letterId ? { ...l, isListenedByParent: true } : l);
  localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(updated));
  
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const letter = letters.find(l => l.id === letterId);
    if (letter) {
      const path = `parents/${uid}/children/${letter.childId}/letters/${letterId}`;
      setDoc(doc(db, 'parents', uid, 'children', letter.childId, 'letters', letterId), cleanObject({
        ...letter,
        isListenedByParent: true
      })).catch(err => {
        handleFirestoreError(err, OperationType.WRITE, path);
      });
    }
  }
}

export function setupInitialParentSession(): ParentProfile {
  const parent = getParent();
  if (!parent) {
    saveParent(INITIAL_PARENT);
    return INITIAL_PARENT;
  }
  return parent;
}

export async function deleteAccountPermanently(uid: string | null): Promise<void> {
  try {
    if (uid && db) {
      const parentDocRef = doc(db, 'parents', uid);
      await deleteDoc(parentDocRef);
    }
  } catch (error) {
    console.error("Error during remote Firestore account deletion:", error);
  } finally {
    localStorage.clear();
  }
}

export async function addCustomPrayerToCloud(childId: string, prayer: Prayer) {
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const path = `parents/${uid}/children/${childId}/customPrayers/${prayer.id}`;
    await setDoc(doc(db, 'parents', uid, 'children', childId, 'customPrayers', prayer.id), cleanObject(prayer)).catch(err => {
      handleFirestoreError(err, OperationType.WRITE, path);
    });
  }
}

export async function addFavoritePrayerToCloud(childId: string, prayer: Prayer) {
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const path = `parents/${uid}/children/${childId}/favoritePrayers/${prayer.id}`;
    await setDoc(doc(db, 'parents', uid, 'children', childId, 'favoritePrayers', prayer.id), cleanObject(prayer)).catch(err => {
      handleFirestoreError(err, OperationType.WRITE, path);
    });
  }
}

export async function removeFavoritePrayerFromCloud(childId: string, prayerId: string) {
  if (auth.currentUser) {
    const uid = auth.currentUser.uid;
    const path = `parents/${uid}/children/${childId}/favoritePrayers/${prayerId}`;
    await deleteDoc(doc(db, 'parents', uid, 'children', childId, 'favoritePrayers', prayerId)).catch(err => {
      handleFirestoreError(err, OperationType.DELETE, path);
    });
  }
}

