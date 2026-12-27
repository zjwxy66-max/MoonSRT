///|
/// Generate independent, dense timelines with repeated IDs and multilingual
/// speaker lines. Reconstruction below uses only original non-timing strings.
test "serialized repair respects durations, source order and every non-time character" {
  for seed in 0..<20 {
    let min_ms = 100 + seed * 24
    let gap = seed * 4
    let input = StringBuilder()
    let expected = StringBuilder()
    input.write_string("\u{feff}")
    expected.write_string("\u{feff}")
    let mut end_ms = -gap
    for i in 0..<250 {
      let eol = match i % 3 {
        0 => "\r\n"
        1 => "\n"
        _ => "\r"
      }
      let id = "0\{i % 97}"
      let body = "  X1:19\{eol}声部\{i}  🎥\{eol}<b>Hi</b>  \{eol}\t\{eol}"
      let lo = (i * 7 + seed) % 59 * 30 + i * 350
      let span = (i * 43 + seed * 23) % 801
      let (a, b) = if i % 4 == 0 { (lo + span, lo) } else { (lo, lo + span) }
      let start = lo.max(end_ms + gap)
      end_ms = start + span.max(min_ms)
      let sa = @moonsrt.format_time(a).unwrap()
      let sb = @moonsrt.format_time(b).unwrap()
      let sc = @moonsrt.format_time(start).unwrap()
      let sd = @moonsrt.format_time(end_ms).unwrap()
      input.write_string("\{id}\{eol} \{sa} -->\t\{sb}\{body}")
      expected.write_string("\{id}\{eol} \{sc} -->\t\{sd}\{body}")
    }
    let report = @moonsrt.repair(
      input.to_string(),
      min_duration_ms=min_ms,
      gap_ms=gap,
      max_drift_ms=-1,
    )
    assert_true(report.ok)
    assert_eq(report.total, 250)
    assert_true(report.output == expected.to_string())
    let again = @moonsrt.repair(
      report.output,
      min_duration_ms=min_ms,
      gap_ms=gap,
      max_drift_ms=0,
    )
    assert_true(again.ok)
    assert_eq(again.changed, 0)
    assert_true(again.output == report.output)
  }
}

///|
test "malformed non-BMP clock and arrow boundaries are handled as diagnostics" {
  for
    time in [
      "00:00:00,00👋 --> 00:00:02,000", "00:00:00,005--👋 00:00:02,000", "00:00:00,005 --> 00:00:02,00👋",
      "00:00:00,005 --> 00:00:02,000🎬",
    ] {
    let source = "1\n\{time}\n字幕"
    let result = @moonsrt.repair(source)
    assert_false(result.ok)
    assert_eq(result.output, source)
    assert_eq(result.issues[0].code, "bad_time")
  }
}
