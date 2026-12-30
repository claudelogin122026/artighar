// Indian languages used for aarti lyrics: native name, HTML lang code and Google Font for the script.
export const LANGUAGES: Record<string, { code: string; native: string; font?: string; family: string }> = {
  Hindi:     { code: 'hi', native: 'हिंदी',   family: "'Tiro Devanagari Hindi', serif" },
  Sanskrit:  { code: 'sa', native: 'संस्कृतम्', family: "'Tiro Devanagari Hindi', serif" },
  Bhojpuri:  { code: 'bho', native: 'भोजपुरी', family: "'Tiro Devanagari Hindi', serif" },
  Marathi:   { code: 'mr', native: 'मराठी',   family: "'Tiro Devanagari Hindi', serif" },
  Gujarati:  { code: 'gu', native: 'ગુજરાતી',  font: 'Noto+Sans+Gujarati', family: "'Noto Sans Gujarati', sans-serif" },
  Bengali:   { code: 'bn', native: 'বাংলা',    font: 'Noto+Sans+Bengali', family: "'Noto Sans Bengali', sans-serif" },
  Assamese:  { code: 'as', native: 'অসমীয়া',  font: 'Noto+Sans+Bengali', family: "'Noto Sans Bengali', sans-serif" },
  Odia:      { code: 'or', native: 'ଓଡ଼ିଆ',    font: 'Noto+Sans+Oriya', family: "'Noto Sans Oriya', sans-serif" },
  Punjabi:   { code: 'pa', native: 'ਪੰਜਾਬੀ',   font: 'Noto+Sans+Gurmukhi', family: "'Noto Sans Gurmukhi', sans-serif" },
  Tamil:     { code: 'ta', native: 'தமிழ்',    font: 'Noto+Sans+Tamil', family: "'Noto Sans Tamil', sans-serif" },
  Telugu:    { code: 'te', native: 'తెలుగు',   font: 'Noto+Sans+Telugu', family: "'Noto Sans Telugu', sans-serif" },
  Kannada:   { code: 'kn', native: 'ಕನ್ನಡ',    font: 'Noto+Sans+Kannada', family: "'Noto Sans Kannada', sans-serif" },
  Malayalam: { code: 'ml', native: 'മലയാളം',  font: 'Noto+Sans+Malayalam', family: "'Noto Sans Malayalam', sans-serif" },
};
export const lang = (name?: string) => LANGUAGES[name ?? 'Hindi'] ?? LANGUAGES.Hindi;
export const fontHref = (name?: string) => {
  const f = lang(name).font;
  return f ? `https://fonts.googleapis.com/css2?family=${f}:wght@400;500&display=swap` : '';
};
export const stateSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
// State → its main language (used as a hint in the admin and on state pages)
export const STATE_LANGUAGE: Record<string, string> = {
  'All India': 'Hindi', 'Andhra Pradesh': 'Telugu', 'Assam': 'Assamese', 'Bihar': 'Hindi', 'Chhattisgarh': 'Hindi',
  'Delhi': 'Hindi', 'Goa': 'Marathi', 'Gujarat': 'Gujarati', 'Haryana': 'Hindi', 'Himachal Pradesh': 'Hindi',
  'Jammu & Kashmir': 'Hindi', 'Jharkhand': 'Hindi', 'Karnataka': 'Kannada', 'Kerala': 'Malayalam',
  'Madhya Pradesh': 'Hindi', 'Maharashtra': 'Marathi', 'Odisha': 'Odia', 'Punjab': 'Punjabi', 'Rajasthan': 'Hindi',
  'Tamil Nadu': 'Tamil', 'Telangana': 'Telugu', 'Tripura': 'Bengali', 'Uttar Pradesh': 'Hindi',
  'Uttarakhand': 'Hindi', 'West Bengal': 'Bengali',
};
