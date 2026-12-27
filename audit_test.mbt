///|
test "audit sees nested conflicts in original spans without inventing cascades" {
  let src = "01\n00:00:00,000 --> 00:00:06,000\nA\n\n2\n00:00:01,000 --> 00:00:02,000\nB\n\n3\n00:00:04,000 --> 00:00:05,000\nC\n\n4\n00:00:06,025 --> 00:00:07,000\nD"
  let a = @moonsrt.audit(src)
  assert_eq(a.total, 4)
  assert_eq(a.findings.length(), 3)
  assert_eq(a.findings[0].code, "overlap")
  assert_eq(a.findings[1].line, 10)
  assert_eq(a.findings[1].related_line, 2)
  assert_eq(a.findings[1].amount_ms, 2000)
  assert_eq(a.findings[2].code, "gap")
  assert_eq(a.findings[2].amount_ms, 15)
  assert_false(@moonsrt.repair(src).ok)
}

///|
test "audit distinguishes disjoint out-of-order cues from overlap and preserves IDs" {
  let src = "17\n00:00:05,000 --> 00:00:06,000\n甲\n\n17\n00:00:02,200 --> 00:00:02,000\n乙"
  let a = @moonsrt.audit(src)
  assert_eq(a.findings.length(), 4)
  assert_eq(a.findings[0].code, "reversed")
  assert_eq(a.findings[1].code, "short")
  assert_eq(a.findings[1].amount_ms, 200)
  assert_eq(a.findings[2].code, "out_of_order")
  assert_eq(a.findings[2].amount_ms, 3000)
  assert_eq(a.findings[3].code, "duplicate_id")
  assert_eq(a.findings[3].related_line, 2)
  assert_eq(@moonsrt.audit(src + "\n\nbad").findings.length(), 0)
  assert_eq(@moonsrt.audit(src, gap_ms=-1).issues[0].code, "bad_options")
}
