// Build from the repository root with rustup target add wasm32-unknown-unknown
// rustc tools/powder.rs --crate-type cdylib --target wasm32-unknown-unknown -C opt-level=s -C panic=abort -C strip=symbols -o public/powder.wasm
#![no_std]

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

#[link(wasm_import_module = "env")]
extern "C" {
    fn sin(x: f64) -> f64;
    fn draw(i: i32, x: f64, y: f64, size: f64, alpha: f64);
}

fn smooth(t: f64) -> f64 {
    let x = t.clamp(0.0, 1.0);
    x * x * (3.0 - 2.0 * x)
}

// The canvas host supplies Math.sin and draws each cluster at its center.
#[no_mangle]
pub unsafe extern "C" fn frame(t: f64, w: f64, h: f64, cx: f64, cy: f64, count: i32) {
    use core::f64::consts::PI;
    for n in 0..count {
        let i = n as f64;
        let side = if n % 2 == 0 { -1.0 } else { 1.0 };
        let phase = i * 0.618034;
        let u = phase - (phase as i32) as f64;
        let age = t - u * 0.24;
        let emerge = smooth(age / 0.56);
        let spread = smooth((age - 0.65) / 0.84);
        let back = smooth((age - 2.02) / 0.57);
        let alpha = emerge * (1.0 - smooth((back - 0.82) / 0.18)) * 0.87;
        if alpha <= 0.0 { continue; }
        let depth = 0.68 + 0.4 * sin(2.41 * i + t * 1.4);
        let x = w * (0.5 + side * ((0.12 + 0.31 * u) * spread
            + sin(i * 3.6 + PI / 2.0) * 0.036 * emerge));
        let y = h * (0.49 + 0.058 * sin(i * 2.1) * emerge
            + 0.18 * spread * sin(5.0 * u + side * 0.9 + t)
            - 0.1 * sin(spread * PI));
        let size = w.min(h) * (0.07 + 0.145 * depth) * emerge * (1.0 - 0.73 * back);
        draw(n, x + (cx - x) * back, y + (cy - y) * back - sin(back * PI) * h * 0.1, size, alpha);
    }
}

