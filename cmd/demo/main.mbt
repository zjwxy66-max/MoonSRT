///|
/// Run with moon run cmd/demo. All sample text is synthetic.
fn main {
  let sample = "1\n00:00:00,000 --> 00:00:01,500\n甲：收到\n\n2\n00:00:01,470 --> 00:00:02,000\n乙：开始吧\n"
  for item in @srt.audit(sample).findings {
    println(
      "Line \{item.line} / \{item.code} \{item.amount_ms} ms / related line \{item.related_line}",
    )
  }
  let result = @srt.repair(sample)
  println(
    "Cues \{result.total} / changed \{result.changed} / max drift \{result.max_drift_ms} ms",
  )
  println(result.output)
}
