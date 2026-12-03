// One codebase, two apps. EXPO_PUBLIC_VARIANT=f7 builds the ACCA Financial Reporting (F7/FR) trainer;
// anything else builds the original Financial Accounting (FA/F3) trainer. The question engine is
// swapped in metro.config.js, the name, package and icons in app.config.js.

export const VARIANT: 'fa' | 'f7' = process.env.EXPO_PUBLIC_VARIANT === 'f7' ? 'f7' : 'fa';
export const IS_F7 = VARIANT === 'f7';

export const APP = IS_F7
  ? {
      name: 'FR Тренажёр',
      course: 'Financial Reporting',
      /** Release tags: f7-apk-<build>. */
      tagPrefix: 'f7-apk-',
      progressTable: 'progress_f7',
      attemptPrefix: 'f7:',
      audio: false,
    }
  : {
      name: 'FA Тренажёр',
      course: 'Financial Accounting',
      tagPrefix: 'apk-',
      progressTable: 'progress',
      attemptPrefix: '',
      audio: true,
    };

/** Storage key for data that belongs to one course (progress, cards, packs). Theme and language stay shared. */
export const vkey = (k: string): string => (IS_F7 ? 'f7_' + k : k);
