/*
 * Một vòng requestAnimationFrame duy nhất cho toàn trang.
 * - pre:    chạy trước (smooth scroll ghi scrollTo)
 * - reader: đọc layout, trả về hàm ghi; mọi reader chạy xong mới tới các hàm ghi (tránh layout thrash)
 */
type Writer = () => void;
type Reader = (t: number) => Writer | void;

const pres = new Set<(t: number) => void>();
const readers = new Set<Reader>();
let queued = false;

function run(t: number) {
  queued = false;
  pres.forEach((f) => f(t));
  const writers: Writer[] = [];
  readers.forEach((r) => {
    const w = r(t);
    if (w) writers.push(w);
  });
  writers.forEach((w) => w());
}

/** Xin chạy một khung hình (an toàn khi gọi nhiều lần). */
export function invalidate() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(run);
}

export function addPre(fn: (t: number) => void) {
  pres.add(fn);
  return () => {
    pres.delete(fn);
  };
}

export function addReader(fn: Reader) {
  readers.add(fn);
  invalidate();
  return () => {
    readers.delete(fn);
  };
}
