package expo.modules.pencilkitmodule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class PencilKitModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("PencilKitModule")

    View(PencilKitModuleView::class) {}
  }
}
