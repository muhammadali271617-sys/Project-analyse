import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { TOPICS } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { REASONS, dayStreak, mistakeDna, predictedScore, stats, topicStats, unseenCount } from '@/lib/progress';
import { reasonLabel } from '@/lib/reason-names';
import { LANGS, useI18n } from '@/lib/i18n';
import { useProgress } from '@/lib/progress-store';
import { useSync } from '@/lib/sync';
import { BANK_NAMES } from '@/lib/packs';
import { usePacks } from '@/lib/packs-store';
import { useLockQuiz } from '@/lib/lock-quiz';
import * as DocumentPicker from 'expo-document-picker';
import { THEME_MODES, useThemeMode } from '@/lib/theme-mode';
import type { Backup } from '@/lib/storage';

type Tone = 'line' | 'bad' | 'badSoft' | 'warn' | 'warnSoft' | 'good' | 'goodSoft' | 'backgroundSelected' | 'textSecondary';
const MAP_LEVELS: { key: string; bg: Tone; fg: Tone; ru: string; uz: string; en: string }[] = [
  { key: 'new', bg: 'backgroundSelected', fg: 'line', ru: 'не начата', uz: 'boshlanmagan', en: 'not started' },
  { key: 'weak', bg: 'badSoft', fg: 'bad', ru: 'слабо, до 50%', uz: 'zaif, 50% gacha', en: 'weak, under 50%' },
  { key: 'mid', bg: 'warnSoft', fg: 'warn', ru: 'в процессе, 50–79%', uz: 'jarayonda, 50–79%', en: 'learning, 50–79%' },
  { key: 'ok', bg: 'goodSoft', fg: 'good', ru: 'готова, от 80%', uz: 'tayyor, 80% dan', en: 'ready, 80%+' },
];
const mapLevel = (att: number, r: number) => MAP_LEVELS[!att ? 0 : r < 50 ? 1 : r < 80 ? 2 : 3];

export default function ProfileScreen() {
  const L10 = useTopics();
  const lq = useLockQuiz();
  const [lqNote, setLqNote] = useState('');
  const c = useTheme();
  const { progress, saveState, exportJson, importJson, reset, backups, restore } = useProgress();
  const [mode, setMode] = useState<'none' | 'export' | 'import'>('none');
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const { lang, setLang, t, tx, days } = useI18n();
  const sync = useSync();
  const theme = useThemeMode();
  const { packs, install, remove } = usePacks();
  const st = stats(progress);
  const [list, setList] = useState<Backup[]>([]);
  useEffect(() => {
    backups().then(setList).catch(() => {});
  }, [backups, msg]);

  const answered = Object.keys(progress.ans).length;
  const attempts = Object.values(progress.ans).reduce((s, r) => s + r.n, 0);
  const correct = Object.values(progress.ans).reduce((s, r) => s + r.ok, 0);
  const score = predictedScore(progress);
  const streak = dayStreak(progress);

  return (
    <Screen>
      <H1>{tx('Прогресс', 'Natijalar', 'Progress')}</H1>
      <Text style={{ color: saveState === 'error' ? c.bad : c.textSecondary }}>
        {saveState === 'saved' ? tx('Всё сохранено на этом устройстве', 'Hammasi shu qurilmada saqlangan', 'Everything is saved on this device') : saveState === 'saving' ? tx('Сохраняю…', 'Saqlanmoqda…', 'Saving…') : tx('Не удалось сохранить. Проверьте память устройства.', 'Saqlab bo‘lmadi. Qurilma xotirasini tekshiring.', 'Could not save. Check the device storage.')}
      </Text>

      <Card>
        <View style={styles.grid}>
          <Fig label={tx('Прогноз балла', 'Ball prognozi', 'Predicted score')} value={score === null ? '—' : `${score}%`} />
          <Fig label={tx('Точность', 'Aniqlik', 'Accuracy')} value={attempts ? `${Math.round((correct / attempts) * 100)}%` : '—'} />
          <Fig label={tx('Вопросов', 'Savollar', 'Questions')} value={String(answered)} />
          <Fig label={tx('Серия', 'Seriya', 'Streak')} value={days(streak)} />
        </View>
        <Body muted>{tx('Новых вопросов в базе осталось', 'Bazada yangi savollar qoldi', 'New questions left in the bank')}: {unseenCount(progress)}.</Body>
      </Card>

      <Card>
        <H2>{tx('Последние 14 дней', 'Oxirgi 14 kun', 'Last 14 days')}</H2>
        <View style={styles.chart}>
          {st.daily.map((d) => {
            const max = Math.max(10, ...st.daily.map((x) => x.n));
            return (
              <View key={d.day} style={styles.col} accessibilityLabel={`${d.day}: ${d.n}`}>
                <View style={{ height: Math.max(2, (d.n / max) * 70), backgroundColor: d.n ? c.accent : c.line, borderRadius: 3 }} />
              </View>
            );
          })}
        </View>
        <Body muted>
          {tx(`На этой неделе занимались ${st.daysThisWeek} из 7 дней.`, `Bu hafta 7 kundan ${st.daysThisWeek} kun shug‘ullandingiz.`, `Studied ${st.daysThisWeek} of 7 days this week.`)}
          {st.accThisWeek !== null ? ` ${tx(tx('Точность', 'Aniqlik', 'Accuracy'), 'Aniqlik', 'Accuracy')} ${st.accThisWeek}%` : ''}
          {st.accThisWeek !== null && st.accLastWeek !== null ? ` (${tx('неделю назад', 'bir hafta oldin', 'a week ago')} ${st.accLastWeek}%).` : st.accThisWeek !== null ? '.' : ''}
          {' ' + tx(`Исправлено ошибок: ${st.fixedMistakes}, ещё на повторе: ${st.openMistakes}.`, `Tuzatilgan xatolar: ${st.fixedMistakes}, hali takrorda: ${st.openMistakes}.`, `Mistakes fixed: ${st.fixedMistakes}, still in review: ${st.openMistakes}.`)}
        </Body>
        {!!progress.exams?.length && (
          <Body muted>
            {tx('Пробные экзамены', 'Sinov imtihonlari', 'Mock exams')}: {progress.exams.slice(-5).map((e) => `${e.pct}%`).join(' → ')}
          </Body>
        )}
      </Card>

      {(() => {
        const dna = mistakeDna(progress);
        if (!dna.open) return null;
        const tagged = REASONS.filter((r) => dna.reasons[r] > 0).sort((a, b) => dna.reasons[b] - dna.reasons[a]);
        return (
          <Card>
            <H2>Mistake DNA</H2>
            <Body muted>
              {tx(`Открытых ошибок: ${dna.open}. Из них уверенно, но неверно: ${dna.sureWrong}.`, `Ochiq xatolar: ${dna.open}. Ulardan ishonch bilan, lekin noto‘g‘ri: ${dna.sureWrong}.`, `Open mistakes: ${dna.open}. Confident but wrong: ${dna.sureWrong}.`)}
            </Body>
            {tagged.map((r) => (
              <View key={r} style={{ gap: 4 }}>
                <Text style={{ color: c.text }}>
                  {reasonLabel(r, tx)} · {dna.reasons[r]}
                </Text>
                <Bar value={(dna.reasons[r] / dna.open) * 100} />
              </View>
            ))}
            {!tagged.length && (
              <Body muted>{tx('Отмечайте причину после ошибки, и здесь появится ваш профиль ошибок.', 'Xatodan keyin sababini belgilang, shunda bu yerda xatolar profilingiz paydo bo‘ladi.', 'Tag the reason after a mistake and your mistake profile appears here.')}</Body>
            )}
            <Body muted>
              {tx('Больше всего ошибок', 'Eng ko‘p xatolar', 'Most mistakes')}: {dna.topics.map(([tid, n]) => `${L10.topic(tid)?.icon ?? ''} ${L10.topic(tid)?.name ?? tid} (${n})`).join(', ')}
            </Body>
            <Button kind="secondary" title={tx('Разобрать ошибки', 'Xatolarni tahlil qilish', 'Review mistakes')} onPress={() => router.push('/practice?mode=replay')} />
          </Card>
        );
      })()}

      <Card>
        <H2>{tx('Метрики успеха', 'Muvaffaqiyat ko‘rsatkichlari', 'Success measures')}</H2>
        <Body muted>{tx('За последние 7 дней, в скобках — неделя до этого.', 'Oxirgi 7 kun, qavsda — undan oldingi hafta.', 'Last 7 days; the week before in brackets.')}</Body>
        <View style={styles.grid}>
          <Fig label={tx('Дни занятий', 'O‘qish kunlari', 'Study days')} value={`${st.daysThisWeek} / 7`} />
          <Fig label={tx('Минуты учёбы', 'O‘qish daqiqalari', 'Study minutes')} value={`${st.minThisWeek} (${st.minLastWeek})`} />
          <Fig label={tx('Решено вопросов', 'Yechilgan savollar', 'Questions answered')} value={`${st.answersThisWeek} (${st.answersLastWeek})`} />
          <Fig label={tx('Верных ответов', 'To‘g‘ri javoblar', 'Correct answers')} value={st.accThisWeek === null ? '—' : `${st.accThisWeek}%${st.accLastWeek === null ? '' : ` (${st.accLastWeek}%)`}`} />
          <Fig label={tx('Слабых тем исправлено', 'Tuzatilgan zaif mavzular', 'Weak topics fixed')} value={String(st.weakFixed)} />
          <Fig label={tx('Пробный экзамен', 'Sinov imtihoni', 'Mock exam')} value={progress.exams?.length ? `${progress.exams[progress.exams.length - 1].pct}%` : '—'} />
        </View>
        <Body muted>{tx('Минуты считаются только во время ответов на вопросы, а не пока приложение просто открыто.', 'Daqiqalar faqat savollarga javob berayotganda hisoblanadi, ilova shunchaki ochiq turganda emas.', 'Minutes count only while you answer questions, not while the app is just open.')}</Body>
      </Card>

      <Card>
        <H2>{tx('Карта прогресса', 'Natijalar xaritasi', 'Progress map')}</H2>
        <View style={styles.legend}>
          {MAP_LEVELS.map((lv) => (
            <View key={lv.key} style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: c[lv.bg], borderColor: c[lv.fg] }]} />
              <Text style={{ color: c.textSecondary, fontSize: 12 }}>{tx(lv.ru, lv.uz, lv.en)}</Text>
            </View>
          ))}
        </View>
        {Object.keys(L10.areas).filter((a) => L10.topics.some((t) => t.area === a)).map((a) => (
          <View key={a} style={{ gap: 6 }}>
            <Label>{a}. {L10.areas[a]}</Label>
            <View style={styles.tiles}>
              {L10.topics.filter((t) => t.area === a).map((t) => {
                const s = topicStats(progress, t.id);
                const lv = mapLevel(s.att, s.readiness);
                return (
                  <Pressable
                    key={t.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${t.name}: ${s.readiness}%`}
                    onPress={() => router.push(`/lesson?tid=${t.id}`)}
                    style={[styles.tile, { backgroundColor: c[lv.bg], borderColor: c[lv.fg] }]}>
                    <Text style={{ fontSize: 18 }}>{t.icon}</Text>
                    <Text style={{ color: c.text, fontSize: 12, flex: 1 }} numberOfLines={2}>{t.name}</Text>
                    <Text style={{ color: c[lv.fg], fontWeight: '700', fontSize: 13, fontVariant: ['tabular-nums'] }}>{s.att ? `${s.readiness}%` : '·'}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
        <Body muted>{tx('Нажмите на тему, чтобы открыть урок.', 'Darsni ochish uchun mavzuni bosing.', 'Tap a topic to open its lesson.')}</Body>
      </Card>

      <Card>
        <H2>{tx('Распорядок и напоминания', 'Kun tartibi va eslatmalar', 'Routine and reminders')}</H2>
        <Body muted>{progress.routine ? (progress.routine.enabled ? tx('Напоминания включены и подстраиваются под ваш день.', 'Eslatmalar yoqilgan va kuningizga moslashadi.', 'Reminders are on and adapt to your day.') : tx('Напоминания выключены.', 'Eslatmalar o‘chirilgan.', 'Reminders are off.')) : tx('Распорядок ещё не настроен.', 'Kun tartibi hali sozlanmagan.', 'Routine is not set up yet.')}</Body>
        <Button kind="secondary" title={tx('Изменить', 'O‘zgartirish', 'Change')} onPress={() => router.push('/routine')} />
      </Card>

      {lq.available && (
        <Card>
          <H2>{tx('Вопрос при включении экрана', 'Ekran yonganda savol', 'Question on every screen-on')}</H2>
          <Body muted>
            {tx(
              'Каждый раз, когда вы включаете экран, на экране блокировки новый вопрос с кнопками «Верно / Неверно». После разблокировки вопрос всплывает сверху. В шторке будет постоянное уведомление, так Android разрешает приложению видеть включение экрана.',
              'Har safar ekranni yoqqaningizda qulf ekranida «To‘g‘ri / Noto‘g‘ri» tugmalari bilan yangi savol chiqadi. Qulfdan chiqarilgach, savol yuqorida paydo bo‘ladi. Pardada doimiy bildirishnoma turadi: Android ilovaga ekran yonishini shu tarzda ko‘rishga ruxsat beradi.',
              'Each time you turn the screen on, the lock screen shows a new question with Correct / Wrong buttons. After you unlock, a question pops up at the top. A permanent notification stays in the shade: that is how Android lets an app notice the screen turning on.',
            )}
          </Body>
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            {[true, false].map((on) => (
              <View key={String(on)} style={{ flexGrow: 1, flexBasis: '45%' }}>
                <Button
                  kind={lq.on === on ? 'primary' : 'secondary'}
                  title={on ? tx('Включено', 'Yoqilgan', 'On') : tx('Выключено', 'O‘chirilgan', 'Off')}
                  onPress={() => lq.set({ on }).then((ok) => setLqNote(ok ? '' : tx('Разрешите уведомления в настройках телефона.', 'Telefon sozlamalarida bildirishnomalarga ruxsat bering.', 'Allow notifications in the phone settings.')))}
                />
              </View>
            ))}
          </View>
          {lq.on && (
            <>
              <Label>{tx('Где показывать', 'Qayerda ko‘rsatish', 'Where to show')}</Label>
              <View style={[styles.row, { flexWrap: 'wrap' }]}>
                {(['both', 'lock', 'unlock'] as const).map((m) => (
                  <View key={m} style={{ flexGrow: 1, flexBasis: '30%' }}>
                    <Button
                      kind={lq.mode === m ? 'primary' : 'secondary'}
                      title={m === 'both' ? tx('Везде', 'Hammasida', 'Both') : m === 'lock' ? tx('Экран блокировки', 'Qulf ekrani', 'Lock screen') : tx('После разблокировки', 'Qulfdan keyin', 'After unlock')}
                      onPress={() => lq.set({ mode: m })}
                    />
                  </View>
                ))}
              </View>
            </>
          )}
          {lq.on && lq.mode !== 'unlock' && !lq.fullScreen && (
            <>
              <Body muted>
                {tx(
                  'Чтобы вопрос открывался прямо поверх экрана блокировки и на него можно было ответить без разблокировки, разрешите приложению полноэкранные уведомления.',
                  'Savol qulf ekrani ustida ochilishi va qulfni ochmasdan javob berish uchun ilovaga to‘liq ekranli bildirishnomalarga ruxsat bering.',
                  'To open the question right over the lock screen and answer without unlocking, allow full-screen notifications for the app.',
                )}
              </Body>
              <Button title={tx('Разрешить показ поверх блокировки', 'Qulf ustida ko‘rsatishga ruxsat', 'Allow over the lock screen')} onPress={lq.openFullScreenSettings} />
            </>
          )}
          {lq.on && lq.mode !== 'lock' && (
            <>
              <Label>{tx('Всплывать после разблокировки', 'Qulfdan chiqarilgach chiqishi', 'Pop up after unlocking')}</Label>
              <View style={[styles.row, { flexWrap: 'wrap' }]}>
                {[0, 15, 30, 60].map((g) => (
                  <View key={g} style={{ flexGrow: 1, flexBasis: '45%' }}>
                    <Button
                      kind={lq.gap === g ? 'primary' : 'secondary'}
                      title={g === 0 ? tx('Каждый раз', 'Har safar', 'Every time') : tx(`Не чаще ${g} мин`, `${g} daqiqada 1 marta`, `At most every ${g} min`)}
                      onPress={() => lq.set({ gap: g })}
                    />
                  </View>
                ))}
              </View>
            </>
          )}
          {!!lqNote && <Body muted>{lqNote}</Body>}
        </Card>
      )}

      <Card>
        <H2>{tx('Пакеты вопросов', 'Savol paketlari', 'Question packs')}</H2>
        <Body muted>{tx('Новые базы вопросов, например от Claude, в формате JSON. Они идут в отдельные банки и не меняют основную базу и пробный экзамен.', 'Yangi savol bazalari, masalan Claude’dan, JSON formatida. Ular alohida banklarga tushadi va asosiy baza hamda sinov imtihonini o‘zgartirmaydi.', 'New question banks, for example from Claude, in JSON format. They go into separate banks and do not change the main bank or the mock exam.')}</Body>
        {packs.map((p) => (
          <View key={p.id} style={styles.topic}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ color: c.text, fontWeight: '600' }} numberOfLines={1}>{p.name}</Text>
              <Text style={{ color: c.textSecondary, fontSize: 12 }}>{BANK_NAMES[p.bank]} · {p.questions.length} {tx('вопросов', 'savol', 'questions')}</Text>
            </View>
            <Button kind="secondary" title={tx('Решать', 'Yechish', 'Solve')} onPress={() => router.push(`/practice?mode=pack&pack=${p.id}`)} />
            <Button kind="secondary" title={tx('Удалить', 'O‘chirish', 'Delete')} onPress={() => remove(p.id)} />
          </View>
        ))}
        <Button
          title={tx('Загрузить пакет из файла', 'Paketni fayldan yuklash', 'Load a pack from a file')}
          onPress={async () => {
            const r = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain', '*/*'], copyToCacheDirectory: true });
            if (r.canceled || !r.assets?.[0]) return;
            const text = await (await fetch(r.assets[0].uri)).text();
            setMsg(await install(text));
          }}
        />
      </Card>

      <Card>
        <H2>{tx('Оформление', 'Ko‘rinish', 'Appearance')}</H2>
        <View style={[styles.row, { flexWrap: 'wrap' }]}>
          {THEME_MODES.map((m) => (
            <View key={m.id} style={{ flexBasis: '47%', flexGrow: 1 }}>
              <Button kind={theme.mode === m.id ? 'primary' : 'secondary'} title={({ system: tx('Как в телефоне', 'Telefondagidek', 'Like the phone'), light: tx('Дневная', 'Kunduzgi', 'Light'), dark: tx('Ночная', 'Tungi', 'Dark'), auto: tx('Авто по времени', 'Vaqtga ko‘ra avto', 'Auto by time') } as Record<string, string>)[m.id] ?? m.name} onPress={() => theme.setMode(m.id)} />
            </View>
          ))}
        </View>
        <Body muted>{tx('«Авто» включает ночную тему с 19:00 до 07:00.', '«Avto» tungi mavzuni 19:00 dan 07:00 gacha yoqadi.', '“Auto” turns on the dark theme from 19:00 to 07:00.')}</Body>
      </Card>

      <Card>
        <H2>{t('lang.title')}</H2>
        <View style={styles.row}>
          {LANGS.map((l) => (
            <View key={l.id} style={{ flex: 1 }}>
              <Button kind={lang === l.id ? 'primary' : 'secondary'} title={l.name} onPress={() => setLang(l.id)} />
            </View>
          ))}
        </View>
        <Body muted>{t('lang.note')}</Body>
      </Card>

      <Card>
        <H2>{tx('Синхронизация', 'Sinxronlash', 'Sync')}</H2>
        <Body muted>
          {!sync.enabled
            ? tx('Облако подключается. Пока прогресс можно перенести вручную: загруженный прогресс объединяется с текущим, ничего не стирается.', 'Bulut ulanmoqda. Hozircha progressni qo‘lda ko‘chirish mumkin: yuklangan progress joriysi bilan birlashadi, hech narsa o‘chmaydi.', 'The cloud is connecting. For now you can move progress manually: imported progress is merged with the current one, nothing is erased.')
            : sync.session
              ? tx(`Аккаунт ${sync.session.user.email}: прогресс общий для телефона и ноутбука.`, `Akkaunt ${sync.session.user.email}: telefon va noutbuk uchun progress umumiy.`, `Account ${sync.session.user.email}: progress is shared between phone and laptop.`)
              : tx('Войдите, чтобы прогресс был общим на телефоне и ноутбуке.', 'Telefon va noutbukda progress umumiy bo‘lishi uchun kiring.', 'Sign in to share progress between phone and laptop.')}
        </Body>
        {sync.enabled && <Button title={sync.session ? tx('Аккаунт', 'Akkaunt', 'Account') : tx('Войти или создать аккаунт', 'Kirish yoki akkaunt yaratish', 'Sign in or create an account')} onPress={() => router.push('/account')} />}
        <Label>{tx('Вручную', 'Qo‘lda', 'Manually')}</Label>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Button kind="secondary" title={tx('Выгрузить', 'Eksport', 'Export')} onPress={() => setMode(mode === 'export' ? 'none' : 'export')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button kind="secondary" title={tx('Загрузить', 'Import', 'Import')} onPress={() => setMode(mode === 'import' ? 'none' : 'import')} />
          </View>
        </View>
        {mode === 'export' && (
          <>
            <Label>{tx('Скопируйте текст и вставьте на другом устройстве', 'Matnni nusxalang va boshqa qurilmaga joylang', 'Copy the text and paste it on the other device')}</Label>
            <TextInput value={exportJson()} multiline editable={false} selectTextOnFocus style={[styles.box, { color: c.text, borderColor: c.line }]} />
          </>
        )}
        {mode === 'import' && (
          <>
            <Label>{tx('Вставьте выгруженный прогресс', 'Eksport qilingan progressni joylang', 'Paste the exported progress')}</Label>
            <TextInput value={paste} onChangeText={setPaste} multiline placeholder="{ ... }" placeholderTextColor={c.textSecondary} style={[styles.box, { color: c.text, borderColor: c.line }]} />
            <Button
              title={tx('Загрузить прогресс', 'Progressni yuklash', 'Import progress')}
              disabled={!paste.trim()}
              onPress={() => {
                if (/"format"\s*:\s*"fa-pack"/.test(paste)) {
                  install(paste).then(setMsg);
                  setPaste('');
                  return;
                }
                const err = importJson(paste);
                setMsg(err ?? tx('Прогресс загружен.', 'Progress yuklandi.', 'Progress imported.'));
                if (!err) setPaste('');
              }}
            />
          </>
        )}
        {!!msg && <Body>{msg}</Body>}
      </Card>

      {list.length > 0 && (
        <Card>
          <H2>{tx('Резервные копии', 'Zaxira nusxalar', 'Backups')}</H2>
          <Body muted>{tx('Копия делается каждый день и перед загрузкой, сбросом или восстановлением.', 'Nusxa har kuni hamda yuklash, tiklash yoki o‘chirishdan oldin olinadi.', 'A copy is made every day and before an import, reset or restore.')}</Body>
          {list.map((b) => (
            <View key={b.id} style={styles.topic}>
              <Text style={{ color: c.text, flex: 1 }}>
                {new Date(b.at).toLocaleString(lang === 'en' ? 'en-GB' : lang === 'uz' ? 'uz-Latn-UZ' : 'ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {b.reason} ·{' '}
                {b.answered}
              </Text>
              <Button
                kind="secondary"
                title={tx('Вернуть', 'Qaytarish', 'Restore')}
                onPress={() => restore(b.id).then((ok) => setMsg(ok ? tx('Прогресс восстановлен из копии.', 'Progress nusxadan tiklandi.', 'Progress restored from the backup.') : tx('Копия не найдена.', 'Nusxa topilmadi.', 'Backup not found.')))}
              />
            </View>
          ))}
        </Card>
      )}

      <Card>
        <H2>{tx('Сбросить прогресс', 'Progressni o‘chirish', 'Reset progress')}</H2>
        <Body muted>{tx('Удалит все ответы и очки на этом устройстве. Перед сбросом сохраняется копия, её можно вернуть.', 'Shu qurilmadagi barcha javoblar va ballar o‘chadi. Oldin nusxa saqlanadi, uni qaytarish mumkin.', 'Deletes all answers and points on this device. A backup is saved first and can be restored.')}</Body>
        <Button
          kind="secondary"
          title={armed ? tx('Нажмите ещё раз, чтобы удалить', 'O‘chirish uchun yana bosing', 'Tap again to delete') : tx('Сбросить', 'O‘chirish', 'Reset')}
          onPress={() => {
            if (!armed) return setArmed(true);
            reset();
            setArmed(false);
            setMsg(tx('Прогресс сброшен.', 'Progress o‘chirildi.', 'Progress reset.'));
          }}
        />
      </Card>
    </Screen>
  );
}

function Fig({ label, value }: { label: string; value: string }) {
  const c = useTheme();
  return (
    <View style={styles.fig}>
      <Label>{label}</Label>
      <Text style={{ color: c.text, fontSize: 22, fontWeight: '800', fontVariant: ['tabular-nums'] }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topic: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { width: 12, height: 12, borderRadius: 4, borderWidth: 1.5 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tile: { flexGrow: 1, flexBasis: '46%', minWidth: 140, flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12, borderWidth: 1.5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  fig: { flexGrow: 1, flexBasis: 120, gap: 2 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 74 },
  col: { flex: 1, justifyContent: 'flex-end' },
  row: { flexDirection: 'row', gap: 10 },
  box: { minHeight: 110, borderWidth: 1, borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'monospace', textAlignVertical: 'top' },
});
