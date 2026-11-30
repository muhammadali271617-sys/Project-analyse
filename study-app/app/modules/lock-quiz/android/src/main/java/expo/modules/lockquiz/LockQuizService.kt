package expo.modules.lockquiz

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.KeyguardManager
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ServiceInfo
import android.net.Uri
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.ServiceCompat
import org.json.JSONObject

/**
 * Keeps a study question on the lock screen and refreshes it every time the screen turns on.
 * After an unlock it also pops up a new question (no more often than the gap the user chose).
 * Android only lets an app hear "screen on" while it is running, hence the small foreground service.
 */
class LockQuizService : Service() {
  companion object {
    const val FS_ID = 7303

    fun canFullScreen(c: Context): Boolean =
      Build.VERSION.SDK_INT < 34 || c.getSystemService(NotificationManager::class.java).canUseFullScreenIntent()
  }

  private val ongoingId = 7301
  private val popupId = 7302
  private val CH = "lockquiz_screen"

  private val receiver = object : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
      when (i.action) {
        Intent.ACTION_SCREEN_ON -> if (mode() != "unlock") onScreenOn()
        Intent.ACTION_USER_PRESENT -> if (mode() != "lock") maybePopup()
      }
    }
  }

  override fun onBind(intent: Intent?): IBinder? = null

  override fun onCreate() {
    super.onCreate()
    channels()
    val n = if (mode() == "unlock") idle() else build(LockQuizStore.next(this), ongoing = true)
    val type = if (Build.VERSION.SDK_INT >= 34) ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE else 0
    ServiceCompat.startForeground(this, ongoingId, n, type)
    val f = IntentFilter().apply {
      addAction(Intent.ACTION_SCREEN_ON)
      addAction(Intent.ACTION_USER_PRESENT)
    }
    if (Build.VERSION.SDK_INT >= 33) registerReceiver(receiver, f, Context.RECEIVER_NOT_EXPORTED) else registerReceiver(receiver, f)
  }

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    if (!LockQuizStore.prefs(this).getBoolean("enabled", false)) {
      stopSelf()
      return START_NOT_STICKY
    }
    // Settings may have changed: redraw the permanent notification in the current mode.
    try {
      val n = if (mode() == "unlock") idle() else build(LockQuizStore.next(this), ongoing = true)
      NotificationManagerCompat.from(this).notify(ongoingId, n)
    } catch (_: SecurityException) {}
    return START_STICKY
  }

  override fun onDestroy() {
    try { unregisterReceiver(receiver) } catch (_: Exception) {}
    super.onDestroy()
  }

  private fun mode(): String = LockQuizStore.prefs(this).getString("mode", "both") ?: "both"

  /** In "after unlock only" mode the required service notification just says what is switched on. */
  private fun idle(): Notification =
    NotificationCompat.Builder(this, CH)
      .setSmallIcon(applicationInfo.icon)
      .setContentTitle(LockQuizStore.prefs(this).getString("idle", "FA") ?: "FA")
      .setContentIntent(link(null, null))
      .setOngoing(true)
      .setSilent(true)
      .setPriority(NotificationCompat.PRIORITY_MIN)
      .build()

  /** Screen on while locked: open the question over the lock screen when Android allows it, else refresh the card. */
  private fun onScreenOn() {
    val locked = getSystemService(KeyguardManager::class.java)?.isKeyguardLocked == true
    if (locked && canFullScreen(this)) {
      val q = LockQuizStore.next(this) ?: return
      val i = Intent(this, LockQuizActivity::class.java).putExtra("q", q.toString())
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
      val pi = PendingIntent.getActivity(this, 7310, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
      val n = NotificationCompat.Builder(this, "lockquiz_fs")
        .setSmallIcon(applicationInfo.icon)
        .setContentTitle(q.optString("title"))
        .setContentText(q.optString("text"))
        .setPriority(NotificationCompat.PRIORITY_HIGH)
        .setCategory(NotificationCompat.CATEGORY_REMINDER)
        .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
        .setFullScreenIntent(pi, true)
        .setAutoCancel(true)
        .setTimeoutAfter(60_000)
        .build()
      try { NotificationManagerCompat.from(this).notify(FS_ID, n) } catch (_: SecurityException) {}
    }
    showOngoing()
  }

  private fun showOngoing() {
    val q = LockQuizStore.next(this) ?: return
    try { NotificationManagerCompat.from(this).notify(ongoingId, build(q, ongoing = true)) } catch (_: SecurityException) {}
  }

  private fun maybePopup() {
    val p = LockQuizStore.prefs(this)
    val gapMs = p.getInt("gap", 30) * 60_000L
    val now = System.currentTimeMillis()
    if (now - p.getLong("lastPopup", 0) < gapMs) return
    val q = LockQuizStore.next(this) ?: return
    p.edit().putLong("lastPopup", now).apply()
    try { NotificationManagerCompat.from(this).notify(popupId, build(q, ongoing = false)) } catch (_: SecurityException) {}
  }

  private fun channels() {
    if (Build.VERSION.SDK_INT < 26) return
    val nm = getSystemService(NotificationManager::class.java)
    // Android hides "silent" (low-importance) notifications on the lock screen, so this channel is normal
    // importance with sound and vibration off: visible on the lock screen, but it never makes a noise.
    nm.deleteNotificationChannel("lockquiz")
    nm.createNotificationChannel(NotificationChannel(CH, "Вопрос на экране блокировки", NotificationManager.IMPORTANCE_DEFAULT).apply {
      lockscreenVisibility = Notification.VISIBILITY_PUBLIC
      setSound(null, null)
      enableVibration(false)
      setShowBadge(false)
    })
    nm.createNotificationChannel(NotificationChannel("lockquiz_fs", "Вопрос поверх экрана блокировки", NotificationManager.IMPORTANCE_HIGH).apply {
      lockscreenVisibility = Notification.VISIBILITY_PUBLIC
      setSound(null, null)
      enableVibration(false)
    })
    nm.createNotificationChannel(NotificationChannel("lockquiz_pop", "Вопрос после разблокировки", NotificationManager.IMPORTANCE_HIGH).apply {
      lockscreenVisibility = Notification.VISIBILITY_PUBLIC
      setSound(null, null)
      enableVibration(false)
    })
  }

  private fun link(q: JSONObject?, said: String?): PendingIntent {
    val b = Uri.Builder().scheme("fatrainer").authority("lockquiz")
    if (q != null) {
      b.appendQueryParameter("id", q.optString("id")).appendQueryParameter("shown", q.optInt("shown").toString())
      if (said != null) b.appendQueryParameter("said", said)
      b.appendQueryParameter("k", System.nanoTime().toString())
    }
    val uri = if (q == null) Uri.parse("fatrainer://") else b.build()
    val i = Intent(Intent.ACTION_VIEW, uri).setPackage(packageName).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    val code = (uri.toString() + (said ?: "")).hashCode()
    return PendingIntent.getActivity(this, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
  }

  private fun build(q: JSONObject?, ongoing: Boolean): Notification {
    val title = q?.optString("title") ?: "FA"
    val text = q?.optString("text") ?: "…"
    val nb = NotificationCompat.Builder(this, if (ongoing) CH else "lockquiz_pop")
      .setSmallIcon(applicationInfo.icon)
      .setContentTitle(title)
      .setContentText(text)
      .setStyle(NotificationCompat.BigTextStyle().bigText(text))
      .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
      .setContentIntent(link(q, null))
      .setOnlyAlertOnce(ongoing)
      .setOngoing(ongoing)
      .setAutoCancel(!ongoing)
      .setPriority(if (ongoing) NotificationCompat.PRIORITY_DEFAULT else NotificationCompat.PRIORITY_HIGH)
      .setCategory(NotificationCompat.CATEGORY_REMINDER)
    if (q != null) {
      nb.addAction(0, q.optString("yes", "✓"), link(q, "yes"))
      nb.addAction(0, q.optString("no", "✗"), link(q, "no"))
    }
    return nb.build()
  }
}
