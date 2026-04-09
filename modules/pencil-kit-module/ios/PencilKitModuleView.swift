import ExpoModulesCore
import PencilKit
import UIKit

/// PKCanvasView + PKToolPicker — yalnızca iOS / iPadOS
class PencilKitModuleView: ExpoView {
  let canvasView = PKCanvasView()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = true
    backgroundColor = .white

    canvasView.backgroundColor = .white
    canvasView.isOpaque = true
    canvasView.drawingPolicy = .anyInput

    addSubview(canvasView)
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    canvasView.frame = bounds
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    guard let window = window else {
      return
    }
    let toolPicker = PKToolPicker.shared(for: window)
    toolPicker.addObserver(canvasView)
    toolPicker.setVisible(true, forFirstResponder: canvasView)
    DispatchQueue.main.async { [weak self] in
      self?.canvasView.becomeFirstResponder()
    }
  }
}
