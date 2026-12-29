package com.draborneagle.run;

import android.content.*;
import android.content.pm.PackageInstaller;
import android.os.Build;

/** Sistem kurulum onayı isteyince onay ekranını açar. Manifestte dışa kapalıdır; yalnız kendi PendingIntent'imiz ulaşır. */
public final class InstallReceiver extends BroadcastReceiver {
  @SuppressWarnings("deprecation") @Override public void onReceive(Context c, Intent i) {
    if (i.getIntExtra(PackageInstaller.EXTRA_STATUS, -1) != PackageInstaller.STATUS_PENDING_USER_ACTION) return;
    Intent ask = Build.VERSION.SDK_INT >= 33 ? i.getParcelableExtra(Intent.EXTRA_INTENT, Intent.class) : i.getParcelableExtra(Intent.EXTRA_INTENT); if (ask != null) c.startActivity(ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
  }
}
