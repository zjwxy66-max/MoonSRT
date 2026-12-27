///|
test "reversed and overlapping cues keep text and exact spacing" {
  let src = "\u{feff}008\r\n 00:00:02.000\t-->\t00:00:01,000  X1:20 X2:41\r\n甲：<i>出发！</i>😄\r\n乙：好\r\n\t\r\n97\n00:00:01,850 --> 00:00:02,900\n[现场声]  "
  let want = "\u{feff}008\r\n 00:00:01.000\t-->\t00:00:02,000  X1:20 X2:41\r\n甲：<i>出发！</i>😄\r\n乙：好\r\n\t\r\n97\n00:00:02,040 --> 00:00:03,090\n[现场声]  "
  let result = @moonsrt.repair(src)
  assert_true(result.ok)
  assert_eq(result.output, want)
  assert_eq(result.max_drift_ms, 190)
  assert_eq(result.changed, 2)
  assert_eq(result.edits[0].reasons[0], "reversed")
  assert_eq(result.edits[1].reasons[0], "overlap")
  assert_eq(@moonsrt.repair(want).changed, 0)
}

///|
test "zero-length and insufficient gap" {
  let src = "1\n00:00:00,000 --> 00:00:00,000\n1\n\n2\n00:00:00,405 --> 00:00:01,100\n2\n"
  let r = @moonsrt.repair(src)
  assert_eq(r.edits[0].after_end, 400)
  assert_eq(r.edits[1].after_start, 440)
  assert_eq(r.edits[1].after_end, 1135)
  assert_eq(r.edits[1].reasons[0], "gap")
}

///|
test "negative shift clamps start while keeping cue duration" {
  let src = "1\n00:00:00,200 --> 00:00:01,200\nabc"
  let r = @moonsrt.repair(src, shift_ms=-400)
  assert_eq(r.output, "1\n00:00:00,000 --> 00:00:01,000\nabc")
  assert_eq(r.max_drift_ms, 200)
  let pos = @moonsrt.repair(src, shift_ms=20000, max_drift_ms=0)
  assert_true(pos.ok)
  assert_eq(pos.max_drift_ms, 0)
}

///|
test "atomic refusal on timeline overflow, malformed source, invalid options, drift cap" {
  let src = "1\n00:00:00,400 --> 00:00:00,000\nA\n\n2\n00:00:00,000 --> 00:00:02,000\nB"
  let drift = @moonsrt.repair(src, max_drift_ms=439)
  assert_false(drift.ok)
  assert_eq(drift.max_drift_ms, 440)
  assert_eq(drift.issues[0].code, "drift_limit")
  assert_eq(drift.output, src)
  assert_eq(drift.changed, 0)
  assert_eq(drift.edits.length(), 0)
  assert_true(@moonsrt.repair(src, max_drift_ms=440).ok)
  assert_eq(
    @moonsrt.repair(src, min_duration_ms=0).issues[0].code,
    "bad_options",
  )
  let invalid = src + "\n\nbroken\n"
  assert_eq(@moonsrt.repair(invalid).output, invalid)
  let late = src + "\n\n3\n99:59:59,900 --> 99:59:59,999\nC"
  let x = @moonsrt.repair(late, max_drift_ms=-1)
  assert_eq(x.issues[0].code, "range")
  assert_eq(x.output, late)
}
