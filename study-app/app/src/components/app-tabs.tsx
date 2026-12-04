import { useI18n } from '@/lib/i18n';
import { APP, IS_SQL } from '@/lib/variant';
import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const { t } = useI18n();
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.backgroundElement}
      indicatorColor={colors.accentSoft}
      labelStyle={{ selected: { color: colors.accent } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{t('tab.today')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="sun.max" md="today" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="topics">
        <NativeTabs.Trigger.Label>{t('tab.topics')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="books.vertical" md="menu_book" />
      </NativeTabs.Trigger>
      {IS_SQL && (
      <NativeTabs.Trigger name="sql">
        <NativeTabs.Trigger.Label>{t('tab.sql')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="terminal" md="terminal" />
      </NativeTabs.Trigger>
      )}
      {APP.audio && (
      <NativeTabs.Trigger name="listen">
        <NativeTabs.Trigger.Label>{t('tab.listen')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="headphones" md="headphones" />
      </NativeTabs.Trigger>
      )}
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>{t('tab.progress')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
