package com.draborneagle.run;

import java.util.*;

/** Site sürümü yamadan önce apk.json'a da bakar */
final class Kanal { static final List<String> EK = Collections.singletonList("/apk.json"); static void kur(String u) { Paket.REL = u + "/apk.json"; } }
