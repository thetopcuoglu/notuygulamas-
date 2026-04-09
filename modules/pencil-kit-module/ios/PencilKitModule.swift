import ExpoModulesCore

public class PencilKitModule: Module {
  public func definition() -> ModuleDefinition {
    Name("PencilKitModule")

    View(PencilKitModuleView.self) {}
  }
}
