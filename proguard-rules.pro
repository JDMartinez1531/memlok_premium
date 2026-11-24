# ============================================
# MemLok R8 / ProGuard Rules
# ============================================

# Cordova uses reflection to create components
-keep class org.apache.cordova.** { *; }
-keep interface org.apache.cordova.** { *; }

# Preserve information needed by reflection
-keepattributes Signature
-keepattributes *Annotation*
-keepattributes InnerClasses
-keepattributes EnclosingMethod

# Keep Cordova classes because Cordova loads some classes using reflection
-keep class org.apache.cordova.** { *; }
-dontwarn org.apache.cordova.**

# Keep classes extending CordovaPlugin
-keep public class * extends org.apache.cordova.CordovaPlugin {
    *;
}

# Keep Cordova WebView implementations
-keep class * implements org.apache.cordova.CordovaWebViewEngine {
    *;
}

# Keep constructors that Cordova may instantiate through reflection
-keepclassmembers class * {
    public <init>(android.content.Context, org.apache.cordova.CordovaPreferences);
}
