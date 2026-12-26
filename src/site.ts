const preview = import.meta.env.MODE === 'preview';
const namespace = preview ? 'flip-it-preview' : 'flip-it';

export const SITE_NAME = preview ? 'Flip It! Preview' : 'Flip It!';
export const MATCH_STORAGE_KEY = `${namespace}-match-state`;
export const THEME_STORAGE_KEY = `${namespace}-theme`;
