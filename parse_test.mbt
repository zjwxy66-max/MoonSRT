///|
test "source offsets across BOM, emoji, mixed line endings and metadata" {
  let source = "\u{feff}007\r\n   00:00:00.125\t--> 00:00:01,500 X1:24 X2:80\r\n👋 甲：你好\r乙：嗨\n  \r9\r00:00:01,900-->00:00:02,222\r完"
  let data = @moonsrt.scan(source)
  assert_eq(data.issues.length(), 0)
  assert_eq(data.cues.length(), 2)
  assert_eq(data.cues[0].id, "007")
  assert_eq(data.cues[0].line, 2)
  assert_eq(data.cues[1].line, 7)
  for cue in data.cues {
    let i = cue.start_at
    let j = cue.end_at
    assert_eq(@moonsrt.parse_time(source[i:i + 12]), Some(cue.start_ms))
    assert_eq(@moonsrt.parse_time(source[j:j + 12]), Some(cue.end_ms))
  }
}

///|
test "detect ambiguous and malformed blocks" {
  let source = "1\n00:00:03,000 --> 00:00:04,000\nHi\n2\n00:00:05,000 --> 00:00:06,000\nthere\n\nabc\n\n3\n00:00:00,000 --> 99:60:00,000\n字幕\n\n4\n00:00:00,000 --> 00:00:02,300"
  let data = @moonsrt.scan(source)
  assert_eq(data.issues.length(), 4)
  assert_eq(data.issues[0].line, 5)
  assert_eq(data.issues[0].code, "missing_separator")
  assert_eq(data.issues[1].code, "bad_index")
  assert_eq(data.issues[2].code, "bad_time")
  assert_eq(data.issues[3].code, "missing_text")
}

///|
test "arrows are fine as dialogue, but empty input has no cues" {
  let data = @moonsrt.scan("4\n00:00:03,000 --> 00:00:04,000\n甲 --> 乙")
  assert_eq(data.issues.length(), 0)
  assert_eq(@moonsrt.scan("\r\n \r\t").issues[0].code, "empty")
}
