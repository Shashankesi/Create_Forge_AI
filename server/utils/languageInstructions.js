/**
 * Shared AI Output Language Instruction Helper
 * Supports:
 * - 'en'       : Natural English (default)
 * - 'hi'       : Natural Hindi written in Devanagari script
 * - 'hinglish' : Conversational Hinglish written primarily in Roman script
 */

function normalizeOutputLanguage(lang) {
  if (!lang || typeof lang !== 'string') return 'en';
  const v = lang.trim().toLowerCase();
  if (v === 'hi' || v === 'hindi') return 'hi';
  if (v === 'hinglish' || v === 'en-in') return 'hinglish';
  return 'en';
}

function getLanguageInstruction(lang) {
  const code = normalizeOutputLanguage(lang);

  if (code === 'hi') {
    return `
====================
OUTPUT LANGUAGE: HINDI (DEVANAGARI SCRIPT)
====================
- Write the ENTIRE output in natural, fluent Hindi using Devanagari script (हिन्दी).
- Do NOT write awkward word-for-word machine-translated Hindi. Write clear, engaging Hindi suited for Indian readers.
- Keep brand names (like CreateForge AI), code blocks, URLs, and standard technical acronyms (SEO, AI, PNG, API, PDF) intact where appropriate.
`;
  }

  if (code === 'hinglish') {
    return `
====================
OUTPUT LANGUAGE: HINGLISH (ROMAN SCRIPT)
====================
- Write the ENTIRE output in natural, conversational Hinglish written PRIMARILY in Roman (Latin) script — the way young Indian creators naturally chat and write online.
- Mix Hindi grammar/expressions smoothly with everyday English technical/creative terms (e.g. "Aaj hum dekhenge ki calm design se aapka focus kaise improve hota hai...").
- DO NOT use Devanagari script in Hinglish output.
- Avoid awkward literal translations; keep the tone friendly, modern, clear, and engaging.
`;
  }

  return '';
}

module.exports = {
  normalizeOutputLanguage,
  getLanguageInstruction,
};
