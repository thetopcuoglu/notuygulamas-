package expo.modules.pencilkitmodule

import android.content.Context
import android.graphics.Color
import android.view.Gravity
import android.widget.TextView
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.views.ExpoView

/**
 * PencilKit yalnızca Apple platformlarında mevcuttur; Android’de bilgilendirici yer tutucu.
 */
class PencilKitModuleView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  init {
    val label = TextView(context).apply {
      text = "PencilKit çizim alanı yalnızca iOS / iPadOS’ta kullanılabilir."
      setTextColor(Color.parseColor("#3C3C43"))
      textSize = 15f
      gravity = Gravity.CENTER
      setPadding(32, 32, 32, 32)
      setBackgroundColor(Color.parseColor("#F2F2F7"))
    }
    addView(label, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
  }
}
