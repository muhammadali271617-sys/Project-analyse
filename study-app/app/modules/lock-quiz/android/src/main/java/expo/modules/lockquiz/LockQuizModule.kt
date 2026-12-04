package expo.modules.lockquiz

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.ContextCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** JS side: hands over a prepared pool of questions and switches the screen-on question service on or off. */
class LockQuizModule : Module() {
  private val ctx: Context
    get() = appContext.reactContext ?: throw IllegalStateException("No context")

  override fun definition() = ModuleDefinition {
    Name("LockQuiz")

    // questions: JSON array of {id, shown, title, text, yes, no}; minGapMin: minutes between pop-up questions after unlock.
    // mode: "lock" (lock screen only), "unlock" (pop-up after unlock only) or "both".
    Function("configure") { questions: String, minGapMin: Int, mode: String, idle: String ->
      LockQuizStore.prefs(ctx).edit().putString("questions", questions).putInt("gap", minGapMin)
        .putString("mode", mode).putString("idle", idle).apply()
    }

    Function("start") {
      LockQuizStore.prefs(ctx).edit().putBoolean("enabled", true).apply()
      ContextCompat.startForegroundService(ctx, Intent(ctx, LockQuizService::class.java))
    }

    Function("stop") {
      LockQuizStore.prefs(ctx).edit().putBoolean("enabled", false).apply()
      ctx.stopService(Intent(ctx, LockQuizService::class.java))
    }

    // Android 14+ asks the user to allow apps to show over the lock screen ("full-screen notifications").
    Function("canFullScreen") { LockQuizService.canFullScreen(ctx) }

    Function("openFullScreenSettings") {
      val i = if (Build.VERSION.SDK_INT >= 34)
        Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:" + ctx.packageName))
      else Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, ctx.packageName)
      ctx.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    /** Answers given over the lock screen, handed to JS once and then cleared. */
    Function("drainAnswers") {
      val p = LockQuizStore.prefs(ctx)
      val s = p.getString("answers", "[]") ?: "[]"
      p.edit().putString("answers", "[]").apply()
      s
    }

    Function("isEnabled") {
      LockQuizStore.prefs(ctx).getBoolean("enabled", false)
    }
  }
}
