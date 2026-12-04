package expo.modules.lockquiz

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.core.content.ContextCompat

/** Brings the screen-on question back after a reboot or an app update, if the user turned it on. */
class LockQuizBootReceiver : BroadcastReceiver() {
  override fun onReceive(c: Context, i: Intent) {
    if (!LockQuizStore.prefs(c).getBoolean("enabled", false)) return
    try { ContextCompat.startForegroundService(c, Intent(c, LockQuizService::class.java)) } catch (_: Exception) {}
  }
}
