const STORAGE_KEYS = {
  USER_DATA: 'prisma_data_v30',
  DATABASE: 'prisma_db_v30',
};

export const storage = {
  // User Data
  getUserData: () => {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  saveUserData: (data) => {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
  },

  // Database (used codes)
  getDatabase: () => {
    const db = localStorage.getItem(STORAGE_KEYS.DATABASE);
    return db ? JSON.parse(db) : { usedCodes: [] };
  },

  saveDatabase: (db) => {
    localStorage.setItem(STORAGE_KEYS.DATABASE, JSON.stringify(db));
  },

  // Helper to check if code is used
  isCodeUsed: (code) => {
    const db = storage.getDatabase();
    return db.usedCodes.includes(code);
  },

  // Helper to mark code as used
  markCodeAsUsed: (code) => {
    const db = storage.getDatabase();
    db.usedCodes.push(code);
    storage.saveDatabase(db);
  },

  // Clear all data
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    localStorage.removeItem(STORAGE_KEYS.DATABASE);
  },
};