///|
test "timestamp boundaries and decimal separators" {
  assert_eq(@moonsrt.parse_time("00:00:00,000"), Some(0))
  assert_eq(@moonsrt.parse_time("00:00:01.005"), Some(1005))
  assert_eq(@moonsrt.parse_time("99:59:59,999"), Some(@moonsrt.LAST_MS))
  assert_eq(@moonsrt.format_time(-1), None)
  assert_eq(@moonsrt.format_time(360000000), None)
  assert_eq(@moonsrt.format_time(3605002), Some("01:00:05,002"))
}

///|
test "refuse malformed clock fields" {
  for
    field in [
      "00:61:00,999", "01:59:60,000", "00:00:00,00", "aa:00:00,000", "01.23:53,900",
      "12:23:34:012",
    ] {
    assert_eq(@moonsrt.parse_time(field[:]), None)
  }
}

///|
test "ten thousand deterministic timestamp round trips" {
  for i in 0..<10000 {
    let ms = i * 35999
    guard @moonsrt.format_time(ms) is Some(str) else {
      fail("unrepresentable timestamp")
    }
    assert_eq(@moonsrt.parse_time(str[:]), Some(ms))
  }
}
