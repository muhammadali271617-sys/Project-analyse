package expo.modules.lockquiz

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject

object LockQuizStore {
  fun prefs(ctx: Context): SharedPreferences = ctx.getSharedPreferences("lock_quiz", Context.MODE_PRIVATE)

  /** Next question from the pool, cycling; null when the app has not sent any yet. */
  fun next(ctx: Context): JSONObject? {
    val p = prefs(ctx)
    val arr = try { JSONArray(p.getString("questions", "[]")) } catch (e: Exception) { JSONArray() }
    if (arr.length() == 0) return null
    val i = p.getInt("index", 0) % arr.length()
    p.edit().putInt("index", i + 1).apply()
    return arr.optJSONObject(i)
  }
}
