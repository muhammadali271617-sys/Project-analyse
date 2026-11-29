import { useMemo } from 'react';

import { TOPICS, areasFor, formulasFor, glossaryFor, topicFor, type Topic } from './engine';
import { useI18n } from './i18n';

/** Topics, glossary and formulas in the current interface language. */
export function useTopics() {
  const { lang } = useI18n();
  return useMemo(() => {
    const topics = TOPICS.map((t) => topicFor(t.id, lang) ?? t);
    const map = new Map(topics.map((t) => [t.id, t]));
    return {
      topics,
      topic: (id: string): Topic | undefined => map.get(id),
      glossary: glossaryFor(lang),
      formulas: formulasFor(lang),
      areas: areasFor(lang),
    };
  }, [lang]);
}
