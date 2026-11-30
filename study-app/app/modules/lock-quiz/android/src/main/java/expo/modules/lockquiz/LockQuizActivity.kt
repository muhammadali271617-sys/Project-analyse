package expo.modules.lockquiz

import android.app.Activity
import android.app.NotificationManager
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.view.WindowManager
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import org.json.JSONArray
import org.json.JSONObject

/**
 * A study question shown over the lock screen when the screen turns on. Answering works without unlocking:
 * the verdict and explanation appear here, and the answer is queued for the app to record next time it opens.
 */
class LockQuizActivity : Activity() {
  private val green = Color.parseColor("#1E6B52")

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    if (Build.VERSION.SDK_INT >= 27) setShowWhenLocked(true)
    else @Suppress("DEPRECATION") window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED)
    getSystemService(NotificationManager::class.java)?.cancel(LockQuizService.FS_ID)
    val q = try { JSONObject(intent.getStringExtra("q") ?: "{}") } catch (e: Exception) { JSONObject() }
    render(q)
  }

  private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

  private fun text(s: String, size: Float, bold: Boolean = false, color: Int = Color.WHITE) = TextView(this).apply {
    text = s
    textSize = size
    setTextColor(color)
    if (bold) typeface = Typeface.DEFAULT_BOLD
    setPadding(0, dp(6), 0, dp(6))
  }

  private fun button(label: String, bg: Int, onClick: () -> Unit) = Button(this).apply {
    text = label
    isAllCaps = false
    textSize = 17f
    setTextColor(Color.WHITE)
    background = GradientDrawable().apply { setColor(bg); cornerRadius = dp(14).toFloat() }
    setOnClickListener { onClick() }
    layoutParams = LinearLayout.LayoutParams(MATCH_PARENT, dp(56)).apply { topMargin = dp(10) }
  }

  private fun render(q: JSONObject) {
    val box = LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      setPadding(dp(24), dp(56), dp(24), dp(32))
      setBackgroundColor(Color.parseColor("#F0101814"))
      gravity = Gravity.TOP
    }
    box.addView(text(q.optString("title"), 15f, color = Color.parseColor("#9FD8C2")))
    box.addView(text(q.optString("q", q.optString("text")), 20f, bold = true))
    box.addView(text("«" + q.optString("opt") + "»", 19f, color = Color.parseColor("#FFE8A3")))
    box.addView(text(q.optString("ask", "Верно?"), 16f, color = Color.parseColor("#CCCCCC")))
    val answers = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    answers.addView(button(q.optString("yes", "✓"), green) { answer(q, "yes", box, answers) })
    answers.addView(button(q.optString("no", "✗"), Color.parseColor("#8A2E2E")) { answer(q, "no", box, answers) })
    answers.addView(button(q.optString("later", "Позже"), Color.parseColor("#444444")) { finish() })
    box.addView(answers)
    setContentView(ScrollView(this).apply { addView(box, MATCH_PARENT, WRAP_CONTENT) })
  }

  private fun answer(q: JSONObject, said: String, box: LinearLayout, answers: LinearLayout) {
    val right = q.optBoolean("right")
    val ok = (said == "yes") == right
    queue(q.optString("id"), said, q.optInt("shown"))
    box.removeView(answers)
    box.addView(text(if (ok) q.optString("okText", "✓") else q.optString("badText", "✗"), 24f, bold = true,
      color = if (ok) Color.parseColor("#7BE0B5") else Color.parseColor("#FF9A9A")))
    box.addView(text(q.optString("ans"), 17f))
    if (q.optString("ex").isNotEmpty()) box.addView(text(q.optString("ex"), 15f, color = Color.parseColor("#DDDDDD")))
    box.addView(button(q.optString("more", "Ещё вопросы"), green) {
      val i = Intent(Intent.ACTION_VIEW, Uri.parse("fatrainer://practice?mode=quick")).setPackage(packageName)
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      startActivity(i)
      finish()
    })
    box.addView(button(q.optString("close", "Закрыть"), Color.parseColor("#444444")) { finish() })
  }

  /** Answers wait here until the app opens and records them in progress. */
  private fun queue(id: String, said: String, shown: Int) {
    val p = LockQuizStore.prefs(this)
    val arr = try { JSONArray(p.getString("answers", "[]")) } catch (e: Exception) { JSONArray() }
    arr.put(JSONObject().put("id", id).put("said", said).put("shown", shown).put("at", System.currentTimeMillis()))
    p.edit().putString("answers", arr.toString()).apply()
  }
}
