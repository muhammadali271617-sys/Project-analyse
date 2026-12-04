// ACCA FA Cloud client: email + password accounts and progress sync through Supabase (free tier).
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import { SUPABASE_ANON_KEY, SUPABASE_URL } from './cloud-config';

export const cloudEnabled = !!SUPABASE_URL && !!SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null = cloudEnabled
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: Platform.OS === 'web' },
    })
  : null;

/** Russian messages for the auth errors people actually hit. */
export function authError(msg: string): string {
  if (/Invalid login credentials/i.test(msg)) return 'Неверная почта или пароль.';
  if (/already registered/i.test(msg)) return 'Эта почта уже зарегистрирована. Войдите с паролем.';
  if (/Email not confirmed/i.test(msg)) return 'Подтвердите почту: откройте письмо от Supabase и нажмите ссылку, затем войдите.';
  if (/Password should be/i.test(msg)) return 'Пароль должен быть не короче 6 символов.';
  if (/rate limit/i.test(msg)) return 'Слишком много попыток. Подождите несколько минут.';
  if (/fetch|network/i.test(msg)) return 'Нет связи с сервером. Проверьте интернет.';
  return msg;
}
