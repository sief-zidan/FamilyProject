// Storage keys
export const KEYS = {
    FAMILIES: 'families',
    EXPENSES: 'expenses',
    DONATIONS: 'donations',
    DISBURSEMENTS: 'disbursements',
    USER: 'currentUser'
};

// Get data from localStorage
export const getData = (key) => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : [];
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return [];
    }
};

// Set data in localStorage
export const setData = (key, value) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error writing to localStorage:', error);
    }
};

// Generate unique ID
export const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format date
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

// Format currency
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP'
    }).format(amount);
};
