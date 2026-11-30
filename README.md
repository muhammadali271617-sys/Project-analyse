# Tasbeh — ovoz tugmalari bilan zikr sanash

Samsung A16 (Android 8.0 va undan yangi har qanday telefon) uchun.

## Imkoniyatlar
- **Ovoz ＋** → +1, **Ovoz −** → −1 (sozlamada ikkalasini ham +1 qilish mumkin)
- Ekrandagi katta doirani bosish ham +1
- Har sanashda yengil titrash, davra (33/99/100/…) tugaganda uzun titrash
- Zikrlar: Subhanalloh, Alhamdulillah, Allohu Akbar, La ilaha illalloh, Astag'firulloh, Salovot yoki o'zingiz yozgan matn
- Davra, bugungi va jami hisob; ilova yopilsa ham saqlanadi
- **Qora ekran** rejimi: ekran deyarli o'chadi (batareya tejaladi), sanash davom etadi. Chiqish — ekranni uzoq bosish yoki «Orqaga»

> Eslatma: telefon ekrani butunlay o'chib (qulflanib) qolsa, Android ovoz tugmalarini oddiy ilovaga bermaydi. Shuning uchun ilova ochiq turganda ekran o'chmaydi, cho'ntakda sanash uchun «Qora ekran»dan foydalaning.

## APK olish (GitHub orqali, kompyutersiz ham bo'ladi)
1. github.com da yangi repo oching (masalan `tasbeh`).
2. Shu papkadagi barcha fayllarni (`.github` papkasi bilan birga) repoga yuklang.
3. Repoda **Actions** bo'limini oching → «Build APK» ishlaydi (3–5 daqiqa).
4. Tugagach, ishga tushirilgan build ichidan **Tasbeh-apk** ni yuklab oling, zip ichidagi `app-debug.apk` ni telefonga o'tkazing.
5. Telefonda APK'ni oching → «Noma'lum manbalardan o'rnatishga ruxsat» bering → O'rnatish.

## Android Studio orqali
Papkani Android Studio'da oching → **Build → Build APK(s)**. APK: `app/build/outputs/apk/debug/app-debug.apk`.
