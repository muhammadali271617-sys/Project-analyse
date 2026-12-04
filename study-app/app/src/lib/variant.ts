// One codebase, three apps. EXPO_PUBLIC_VARIANT=f7 builds the ACCA Financial Reporting (F7/FR) trainer,
// EXPO_PUBLIC_VARIANT=nsbu builds the Uzbekistan national accounting standards (НСБУ / BHMS) trainer;
// EXPO_PUBLIC_VARIANT=sql builds the SQL trainer (queries run offline on a training database);
// anything else builds the original Financial Accounting (FA/F3) trainer. The question engine is
// swapped in metro.config.js, the name, package and icons in app.config.js.

const V = process.env.EXPO_PUBLIC_VARIANT;
export const VARIANT: 'fa' | 'f7' | 'nsbu' | 'sql' = V === 'f7' ? 'f7' : V === 'nsbu' ? 'nsbu' : V === 'sql' ? 'sql' : 'fa';
export const IS_F7 = VARIANT === 'f7';
export const IS_NSBU = VARIANT === 'nsbu';
export const IS_SQL = VARIANT === 'sql';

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
  : IS_NSBU
    ? {
        name: 'НСБУ Тренажёр',
        course: 'НСБУ',
        /** Release tags: nsbu-apk-<build>. */
        tagPrefix: 'nsbu-apk-',
        progressTable: 'progress_nsbu',
        attemptPrefix: 'nsbu:',
        audio: false,
      }
    : IS_SQL
    ? {
        name: 'SQL Тренажёр',
        course: 'SQL',
        /** Release tags: sql-apk-<build>. */
        tagPrefix: 'sql-apk-',
        progressTable: 'progress_sql',
        attemptPrefix: 'sql:',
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
export const vkey = (k: string): string => (IS_F7 ? 'f7_' + k : IS_NSBU ? 'nsbu_' + k : IS_SQL ? 'sql_' + k : k);
