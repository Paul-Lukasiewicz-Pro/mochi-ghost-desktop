// Draws Mochi's tray icons and the app icon's source image (macOS only).
//   swift scripts/generate-icons.swift && bun run tauri icon src-tauri/icons/logo.png
import AppKit

let ink = NSColor(srgbRed: 0x2A / 255, green: 0x24 / 255, blue: 0x40 / 255, alpha: 1)
let coral = NSColor(srgbRed: 1, green: 0x7F / 255, blue: 0x66 / 255, alpha: 1)
let cream = NSColor(srgbRed: 1, green: 0xF9 / 255, blue: 0xF3 / 255, alpha: 1)
let cheek = NSColor(srgbRed: 1, green: 0xB3 / 255, blue: 0xA3 / 255, alpha: 1)
let mochi = NSColor(srgbRed: 0xC9 / 255, green: 0xBD / 255, blue: 0xFB / 255, alpha: 1)
let recording = NSColor(srgbRed: 1, green: 0x9E / 255, blue: 0x8A / 255, alpha: 1)

func write(_ path: String, size: Int, _ draw: () -> Void) {
    let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: size, pixelsHigh: size, bitsPerSample: 8,
        samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
        bytesPerRow: 0, bitsPerPixel: 0)!
    let context = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = context
    // Top-left origin, like the SVG paths.
    context.cgContext.translateBy(x: 0, y: CGFloat(size))
    context.cgContext.scaleBy(x: 1, y: -1)
    draw()
    context.flushGraphics()
    try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: path))
}

/// Mochi's body in Android's 80-unit space (x 12...68, y 18...73).
func body() -> NSBezierPath {
    let p = NSBezierPath()
    p.move(to: NSPoint(x: 12, y: 46))
    p.appendArc(withCenter: NSPoint(x: 40, y: 46), radius: 28, startAngle: 180, endAngle: 360)
    p.line(to: NSPoint(x: 68, y: 73))
    func quad(_ c: NSPoint, _ e: NSPoint) {
        let s = p.currentPoint
        p.curve(
            to: e,
            controlPoint1: NSPoint(x: s.x + 2 / 3 * (c.x - s.x), y: s.y + 2 / 3 * (c.y - s.y)),
            controlPoint2: NSPoint(x: e.x + 2 / 3 * (c.x - e.x), y: e.y + 2 / 3 * (c.y - e.y)))
    }
    quad(NSPoint(x: 58.67, y: 61), NSPoint(x: 49.33, y: 73))
    quad(NSPoint(x: 40, y: 61), NSPoint(x: 30.67, y: 73))
    quad(NSPoint(x: 21.33, y: 61), NSPoint(x: 12, y: 73))
    p.close()
    p.lineWidth = 6
    p.lineJoinStyle = .round
    return p
}

func oval(_ x: CGFloat, _ y: CGFloat, _ rx: CGFloat, _ ry: CGFloat) {
    NSBezierPath(ovalIn: NSRect(x: x - rx, y: y - ry, width: 2 * rx, height: 2 * ry)).fill()
}

func smile(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ depth: CGFloat, _ line: CGFloat) {
    let p = NSBezierPath()
    p.move(to: NSPoint(x: x - w, y: y))
    p.curve(
        to: NSPoint(x: x + w, y: y), controlPoint1: NSPoint(x: x - w / 3, y: y + depth),
        controlPoint2: NSPoint(x: x + w / 3, y: y + depth))
    p.lineWidth = line
    p.lineCapStyle = .round
    p.stroke()
}

/// Maps the 80-unit space, centred on Mochi, onto a square of `size`.
func place(_ size: CGFloat, scale: CGFloat, rotate: CGFloat = 0) {
    let cg = NSGraphicsContext.current!.cgContext
    cg.translateBy(x: size / 2, y: size / 2)
    cg.rotate(by: rotate * .pi / 180)
    cg.scaleBy(x: size / 80 * scale, y: size / 80 * scale)
    cg.translateBy(x: -40, y: -45.5)
}

enum Mood { case idle, recording, transcribing }

func tray(_ name: String, _ color: NSColor, _ mood: Mood, warning: Bool = false, disc: Bool = false) {
    write("src-tauri/resources/\(name).png", size: 64) {
        let cg = NSGraphicsContext.current!.cgContext
        color.set()
        if disc { NSBezierPath(ovalIn: NSRect(x: 1, y: 1, width: 62, height: 62)).fill() }
        cg.saveGState()
        place(64, scale: disc ? 0.82 : 1.05)
        if disc { cg.setBlendMode(.clear) }
        let ghost = body()
        ghost.fill()
        ghost.stroke()
        // The face is punched out of the body, or back in on a disc.
        cg.setBlendMode(disc ? .normal : .clear)
        for x: CGFloat in [30, 50] {
            if mood == .transcribing { smile(x, 42, 5.5, 5, 4.5) } else { oval(x, 42, 4.6, 5.2) }
        }
        if mood == .recording { oval(40, 55, 5, 6) }
        cg.restoreGState()
        if warning {
            cg.setBlendMode(.clear)
            NSBezierPath(ovalIn: NSRect(x: 29, y: 29, width: 35, height: 35)).fill()
            cg.setBlendMode(.normal)
            NSBezierPath(ovalIn: NSRect(x: 32, y: 32, width: 31, height: 31)).fill()
            cg.setBlendMode(.clear)
            NSBezierPath(roundedRect: NSRect(x: 45, y: 37, width: 5, height: 13), xRadius: 2.5, yRadius: 2.5).fill()
            oval(47.5, 55.5, 3, 3)
        }
    }
}

for (suffix, color) in [("", NSColor.white), ("_dark", NSColor.black)] {
    tray("tray_idle\(suffix)", color, .idle)
    tray("tray_idle_warning\(suffix)", color, .idle, warning: true)
    tray("tray_recording\(suffix)", color, .recording, disc: true)
    tray("tray_transcribing\(suffix)", color, .transcribing, disc: true)
}
tray("handy", mochi, .idle)
tray("handy_warning", mochi, .idle, warning: true)
tray("recording", recording, .recording)
tray("transcribing", mochi, .transcribing)

// The Android launcher icon: Mochi tilted, winking, on coral.
write("src-tauri/icons/logo.png", size: 1024) {
    coral.setFill()
    NSBezierPath(roundedRect: NSRect(x: 100, y: 100, width: 824, height: 824), xRadius: 186, yRadius: 186).fill()
    place(1024, scale: 0.6, rotate: -10)
    let ghost = body()
    cream.set()
    ghost.fill()
    ghost.stroke()
    cheek.set()
    oval(23, 50, 4.5, 2.8)
    oval(57, 50, 4.5, 2.8)
    ink.set()
    oval(31, 42, 3.5, 3.5)
    smile(49, 43, 4, -3, 3)
    smile(40, 49.5, 3.5, 2.7, 2.6)
}
