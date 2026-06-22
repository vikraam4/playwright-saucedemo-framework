// constants/links.ts

// Base URL (change once → used everywhere)
const BASE = 'https://www.saucedemo.com';

export const URLS = {
    BASE,

    // Public (no login required) pages
    pages: {
        home: `${BASE}/`,
        inventory: `${BASE}/inventory.html`,
    }
} as const;

// Full type support: URLS.pages.home, URLS.api.register, etc.
export type URLStructure = typeof URLS;