package uz.tasbeh;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.text.InputType;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Tasbeh: telefonning ovoz tugmalari bilan zikr sanash.
 *  Ovoz +  -> +1
 *  Ovoz -  -> -1 (sozlamada +1 qilish mumkin)
 */
public class MainActivity extends Activity {

    private static final String[] NAMES = {
            "Subhanalloh",
            "Alhamdulillah",
            "Allohu Akbar",
            "La ilaha illalloh",
            "Astag'firulloh",
            "Salovot"
    };
    private static final String[] ARABIC = {
            "سُبْحَانَ اللّٰهِ",
            "اَلْحَمْدُ لِلّٰهِ",
            "اَللّٰهُ أَكْبَرُ",
            "لَا إِلٰهَ إِلَّا اللّٰهُ",
            "أَسْتَغْفِرُ اللّٰهَ",
            "اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ"
    };

    private static final int BG = Color.parseColor("#0E1A14");
    private static final int CARD = Color.parseColor("#1D3528");
    private static final int GOLD = Color.parseColor("#E8D9A8");
    private static final int GRAY = Color.parseColor("#9DB3A6");

    private SharedPreferences prefs;
    private int count, rounds, today, zikrIdx, target;
    private long total;
    private String customZikr, day;
    private boolean vibrate, downMinus, autoNext, blackMode;

    private TextView tvArabic, tvZikr, tvCount, tvTarget, tvStats, tvHint;
    private View overlay;
    private Vibrator vibrator;

    // ---------------------------------------------------------------- lifecycle

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setStatusBarColor(BG);
        getWindow().setNavigationBarColor(BG);
        prefs = getSharedPreferences("tasbeh", MODE_PRIVATE);
        vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        load();
        setContentView(buildUi());
        refresh();
    }

    @Override
    protected void onPause() {
        super.onPause();
        save();
    }

    // ---------------------------------------------------------------- volume keys

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN) {
            if (event.getRepeatCount() == 0) {          // tugmani bosib turish hisoblanmaydi
                if (keyCode == KeyEvent.KEYCODE_VOLUME_DOWN && downMinus) {
                    dec();
                } else {
                    inc();
                }
            }
            return true;                                // ovoz balandligi o'zgarmaydi
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    public boolean onKeyUp(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN) {
            return true;
        }
        return super.onKeyUp(keyCode, event);
    }

    @Override
    public void onBackPressed() {
        if (blackMode) {
            setBlack(false);
        } else {
            super.onBackPressed();
        }
    }

    // ---------------------------------------------------------------- counting

    private void inc() {
        checkDay();
        count++;
        total++;
        today++;
        if (target > 0 && count >= target) {
            rounds++;
            count = 0;
            vibratePattern(new long[]{0, 300, 150, 300});
            if (autoNext && zikrIdx >= 0) {
                zikrIdx = (zikrIdx + 1) % NAMES.length;
            }
        } else {
            vibrateMs(30);
        }
        save();
        refresh();
    }

    private void dec() {
        if (count <= 0) return;
        checkDay();
        count--;
        if (total > 0) total--;
        if (today > 0) today--;
        vibrateMs(15);
        save();
        refresh();
    }

    private void vibrateMs(long ms) {
        if (!vibrate || vibrator == null || !vibrator.hasVibrator()) return;
        vibrator.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
    }

    private void vibratePattern(long[] pattern) {
        if (!vibrate || vibrator == null || !vibrator.hasVibrator()) return;
        vibrator.vibrate(VibrationEffect.createWaveform(pattern, -1));
    }

    // ---------------------------------------------------------------- storage

    private void load() {
        count = prefs.getInt("count", 0);
        rounds = prefs.getInt("rounds", 0);
        today = prefs.getInt("today", 0);
        total = prefs.getLong("total", 0);
        day = prefs.getString("day", "");
        zikrIdx = prefs.getInt("zikr", 0);
        target = prefs.getInt("target", 33);
        customZikr = prefs.getString("custom", "");
        vibrate = prefs.getBoolean("vibrate", true);
        downMinus = prefs.getBoolean("downMinus", true);
        autoNext = prefs.getBoolean("autoNext", false);
        if (zikrIdx >= NAMES.length) zikrIdx = 0;
        checkDay();
    }

    private void save() {
        prefs.edit()
                .putInt("count", count)
                .putInt("rounds", rounds)
                .putInt("today", today)
                .putLong("total", total)
                .putString("day", day)
                .putInt("zikr", zikrIdx)
                .putInt("target", target)
                .putString("custom", customZikr)
                .putBoolean("vibrate", vibrate)
                .putBoolean("downMinus", downMinus)
                .putBoolean("autoNext", autoNext)
                .apply();
    }

    private void checkDay() {
        String d = new SimpleDateFormat("yyyyMMdd", Locale.US).format(new Date());
        if (!d.equals(day)) {
            day = d;
            today = 0;
        }
    }

    // ---------------------------------------------------------------- UI

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private View buildUi() {
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(BG);

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(20), dp(28), dp(20), dp(20));
        root.addView(col, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        tvArabic = text(30, GOLD, false);
        col.addView(tvArabic, wrap());

        tvZikr = text(22, Color.WHITE, true);
        tvZikr.setPadding(0, dp(6), 0, 0);
        col.addView(tvZikr, wrap());

        // Katta raqam joyi - bosilsa ham +1
        LinearLayout counter = new LinearLayout(this);
        counter.setOrientation(LinearLayout.VERTICAL);
        counter.setGravity(Gravity.CENTER);
        counter.setClickable(true);
        counter.setOnClickListener(v -> inc());
        GradientDrawable circle = new GradientDrawable();
        circle.setShape(GradientDrawable.OVAL);
        circle.setColor(CARD);
        circle.setStroke(dp(3), GOLD);
        counter.setBackground(circle);

        tvCount = text(96, Color.WHITE, true);
        tvCount.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
        counter.addView(tvCount, wrap());
        tvTarget = text(18, GRAY, false);
        counter.addView(tvTarget, wrap());

        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(dp(270), dp(270));
        clp.gravity = Gravity.CENTER_HORIZONTAL;
        clp.topMargin = dp(24);
        clp.bottomMargin = dp(16);
        LinearLayout centerBox = new LinearLayout(this);
        centerBox.setGravity(Gravity.CENTER);
        centerBox.addView(counter, clp);
        col.addView(centerBox, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        tvStats = text(15, GRAY, false);
        col.addView(tvStats, wrap());

        tvHint = text(14, GRAY, false);
        tvHint.setPadding(0, dp(6), 0, dp(14));
        col.addView(tvHint, wrap());

        LinearLayout row1 = row();
        row1.addView(button("Zikr", v -> chooseZikr()), weight());
        row1.addView(button("Maqsad", v -> chooseTarget()), weight());
        row1.addView(button("Sozlama", v -> settings()), weight());
        col.addView(row1, wrap());

        LinearLayout row2 = row();
        row2.addView(button("Nolga", v -> resetDialog()), weight());
        row2.addView(button("Qora ekran", v -> setBlack(true)), weight());
        col.addView(row2, wrap());

        // Qora ekran: ekran qorong'i, lekin sanash ishlayveradi
        overlay = new View(this);
        overlay.setBackgroundColor(Color.BLACK);
        overlay.setVisibility(View.GONE);
        overlay.setClickable(true);
        overlay.setOnClickListener(v -> inc());
        overlay.setOnLongClickListener(v -> {
            setBlack(false);
            return true;
        });
        root.addView(overlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        return root;
    }

    private TextView text(int sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setTextSize(sp);
        t.setTextColor(color);
        t.setGravity(Gravity.CENTER);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private Button button(String label, View.OnClickListener l) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(16);
        b.setTextColor(Color.WHITE);
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(14));
        bg.setColor(CARD);
        b.setBackground(bg);
        b.setOnClickListener(l);
        return b;
    }

    private LinearLayout row() {
        LinearLayout r = new LinearLayout(this);
        r.setOrientation(LinearLayout.HORIZONTAL);
        return r;
    }

    private LinearLayout.LayoutParams wrap() {
        return new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    }

    private LinearLayout.LayoutParams weight() {
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(0, dp(52), 1f);
        p.setMargins(dp(5), dp(5), dp(5), dp(5));
        return p;
    }

    private void refresh() {
        if (zikrIdx >= 0) {
            tvArabic.setText(ARABIC[zikrIdx]);
            tvArabic.setVisibility(View.VISIBLE);
            tvZikr.setText(NAMES[zikrIdx]);
        } else {
            tvArabic.setVisibility(View.GONE);
            tvZikr.setText(customZikr.isEmpty() ? "Zikr" : customZikr);
        }
        tvCount.setText(String.valueOf(count));
        tvTarget.setText(target > 0 ? "/ " + target : "cheksiz");
        tvStats.setText("Davra: " + rounds + "    Bugun: " + today + "    Jami: " + total);
        tvHint.setText(downMinus
                ? "Ovoz ＋ → qo'shish     Ovoz − → ayirish"
                : "Ikkala ovoz tugmasi ham → qo'shish");
    }

    private void setBlack(boolean on) {
        blackMode = on;
        overlay.setVisibility(on ? View.VISIBLE : View.GONE);
        WindowManager.LayoutParams lp = getWindow().getAttributes();
        lp.screenBrightness = on ? 0.01f : WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE;
        getWindow().setAttributes(lp);
        if (on) {
            Toast.makeText(this,
                    "Sanash davom etadi. Chiqish: ekranni uzoq bosing yoki «Orqaga»",
                    Toast.LENGTH_LONG).show();
        }
    }

    // ---------------------------------------------------------------- dialogs

    private AlertDialog.Builder dialog() {
        return new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert);
    }

    private void chooseZikr() {
        String[] items = new String[NAMES.length + 1];
        System.arraycopy(NAMES, 0, items, 0, NAMES.length);
        items[NAMES.length] = "O'zim yozaman…";
        dialog().setTitle("Zikrni tanlang")
                .setItems(items, (d, which) -> {
                    if (which < NAMES.length) {
                        zikrIdx = which;
                        count = 0;
                        save();
                        refresh();
                    } else {
                        askText();
                    }
                })
                .show();
    }

    private void askText() {
        EditText et = new EditText(this);
        et.setText(customZikr);
        et.setSingleLine(true);
        dialog().setTitle("Zikr matni")
                .setView(et)
                .setPositiveButton("OK", (d, w) -> {
                    customZikr = et.getText().toString().trim();
                    zikrIdx = -1;
                    count = 0;
                    save();
                    refresh();
                })
                .setNegativeButton("Bekor", null)
                .show();
    }

    private void chooseTarget() {
        final String[] items = {"33", "99", "100", "1000", "Cheksiz", "Boshqa son…"};
        final int[] values = {33, 99, 100, 1000, 0, -1};
        dialog().setTitle("Maqsad (bir davra)")
                .setItems(items, (d, which) -> {
                    if (values[which] >= 0) {
                        target = values[which];
                        save();
                        refresh();
                    } else {
                        askNumber();
                    }
                })
                .show();
    }

    private void askNumber() {
        EditText et = new EditText(this);
        et.setInputType(InputType.TYPE_CLASS_NUMBER);
        if (target > 0) et.setText(String.valueOf(target));
        dialog().setTitle("Nechta?")
                .setView(et)
                .setPositiveButton("OK", (d, w) -> {
                    try {
                        int v = Integer.parseInt(et.getText().toString().trim());
                        if (v > 0) {
                            target = v;
                            if (count >= target) count = 0;
                            save();
                            refresh();
                        }
                    } catch (NumberFormatException ignored) {
                    }
                })
                .setNegativeButton("Bekor", null)
                .show();
    }

    private void settings() {
        final String[] items = {
                "Vibratsiya",
                "Ovoz − tugmasi ayirsin (o'chiq bo'lsa u ham qo'shadi)",
                "Davra tugagach keyingi zikrga o'tish"
        };
        final boolean[] checked = {vibrate, downMinus, autoNext};
        dialog().setTitle("Sozlamalar")
                .setMultiChoiceItems(items, checked, (d, which, isChecked) -> checked[which] = isChecked)
                .setPositiveButton("OK", (d, w) -> {
                    vibrate = checked[0];
                    downMinus = checked[1];
                    autoNext = checked[2];
                    save();
                    refresh();
                })
                .setNegativeButton("Bekor", null)
                .show();
    }

    private void resetDialog() {
        dialog().setTitle("Nolga tushirish")
                .setMessage("Joriy son va davralar nolga tushadi.\n«Hammasini» — bugungi va jami hisob ham.")
                .setPositiveButton("Nolga", (d, w) -> {
                    count = 0;
                    rounds = 0;
                    save();
                    refresh();
                })
                .setNeutralButton("Hammasini", (d, w) -> {
                    count = 0;
                    rounds = 0;
                    today = 0;
                    total = 0;
                    save();
                    refresh();
                })
                .setNegativeButton("Bekor", null)
                .show();
    }
}
