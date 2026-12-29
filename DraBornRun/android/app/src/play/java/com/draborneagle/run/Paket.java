package com.draborneagle.run;

import android.content.Context;

/** Google Play sürümü: uygulama paketini yalnız Play günceller, burada bilerek iş yapılmaz. */
final class Paket {
  Paket(Context a, Updater.Say s) {}
  boolean yeni() { return false; }
  void kur() {}
}
