package expo.modules.lockquiz

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject

object LockQuizStore {
  fun prefs(ctx: Context): SharedPreferences = ctx.getSharedPreferences("lock_quiz", Context.MODE_PRIVATE)

  /**
   * Next question from the pool, skipping ones already answered on the lock screen and not yet seen by
   * the app (the app then rebuilds the pool without them). Cycles only when every question was answered.
   * Null when the app has not sent any yet.
   */
  fun next(ctx: Context): JSONObject? {
    val p = prefs(ctx)
    val arr = try { JSONArray(p.getString("questions", "[]")) } catch (e: Exception) { JSONArray() }
    if (arr.length() == 0) return null
    val answered = HashSet<String>()
    try {
      val a = JSONArray(p.getString("answers", "[]"))
      for (k in 0 until a.length()) answered.add(a.optJSONObject(k)?.optString("id") ?: "")
    } catch (e: Exception) {}
    val start = p.getInt("index", 0)
    for (k in 0 until arr.length()) {
      val i = (start + k) % arr.length()
      val q = arr.optJSONObject(i) ?: continue
      if (q.optString("id") in answered) continue
      p.edit().putInt("index", i + 1).apply()
      return q
    }
    val i = start % arr.length()
    p.edit().putInt("index", i + 1).apply()
    return arr.optJSONObject(i)
  }
}
