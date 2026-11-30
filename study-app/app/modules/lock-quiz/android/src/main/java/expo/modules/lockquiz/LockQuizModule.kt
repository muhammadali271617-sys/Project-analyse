package expo.modules.lockquiz

import android.content.Context
import android.content.Intent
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
    Function("configure") { questions: String, minGapMin: Int ->
      LockQuizStore.prefs(ctx).edit().putString("questions", questions).putInt("gap", minGapMin).apply()
    }

    Function("start") {
      LockQuizStore.prefs(ctx).edit().putBoolean("enabled", true).apply()
      ContextCompat.startForegroundService(ctx, Intent(ctx, LockQuizService::class.java))
    }

    Function("stop") {
      LockQuizStore.prefs(ctx).edit().putBoolean("enabled", false).apply()
      ctx.stopService(Intent(ctx, LockQuizService::class.java))
    }

    Function("isEnabled") {
      LockQuizStore.prefs(ctx).getBoolean("enabled", false)
    }
  }
}
