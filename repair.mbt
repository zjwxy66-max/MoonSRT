///|
/// Timing edits carry original numeric IDs as strings, including leading zeros.
#derive(ToJson)
pub(all) struct Edit {
  line : Int32
  id : String
  before_start : Int32
  before_end : Int32
  after_start : Int32
  after_end : Int32
  reasons : Array[String]
}

///|
/// A failure returns the entire original text, zero changes and no partial plan.
#derive(ToJson)
pub(all) struct Report {
  ok : Bool
  output : String
  total : Int32
  changed : Int32
  max_drift_ms : Int32
  issues : Array[Issue]
  edits : Array[Edit]
}

///|
fn reject(
  input : String,
  total : Int32,
  drift : Int32,
  issues : Array[Issue],
) -> Report {
  {
    ok: false,
    output: input,
    total,
    changed: 0,
    max_drift_ms: drift,
    issues,
    edits: [],
  }
}

///|
/// Repair without changing cue order. A short cue grows to the right, and
/// a later overlapping cue slides to the right with its duration preserved.
/// For drift accounting, the baseline is each sorted, globally shifted span.
/// A cap of -1 disables the safety limit. All other settings are milliseconds.
/// Use shift_ms=0 for an idempotent pass.
pub fn repair(
  input : String,
  min_duration_ms~ : Int32 = 400,
  gap_ms~ : Int32 = 40,
  shift_ms~ : Int32 = 0,
  max_drift_ms~ : Int32 = 2000,
) -> Report {
  if min_duration_ms < 1 ||
    min_duration_ms > 3600000 ||
    gap_ms < 0 ||
    gap_ms > 3600000 ||
    shift_ms < -LAST_MS ||
    shift_ms > LAST_MS ||
    max_drift_ms < -1 ||
    max_drift_ms > LAST_MS {
    return reject(input, 0, 0, [{ line: 0, code: "bad_options", }])
  }
  let data = scan(input)
  let total = data.cues.length()
  if !data.issues.is_empty() {
    return reject(input, total, 0, data.issues)
  }
  let out = StringBuilder()
  let edits : Array[Edit] = []
  let mut copied = 0
  let mut previous = -gap_ms
  let mut max_drift = 0
  let violations : Array[Issue] = []
  for c in data.cues {
    let reasons : Array[String] = []
    if c.end_ms < c.start_ms {
      reasons.push("reversed")
    }
    if shift_ms != 0 {
      reasons.push("shift")
    }
    let target_start = c.start_ms.min(c.end_ms) + shift_ms
    let target_end = c.start_ms.max(c.end_ms) + shift_ms
    let duration = target_end - target_start
    if duration < min_duration_ms {
      reasons.push("short")
    }
    if target_start < 0 {
      reasons.push("clamp")
    }
    let proposed = target_start.max(0)
    if proposed < previous {
      reasons.push("overlap")
    } else if proposed < previous + gap_ms {
      reasons.push("gap")
    }
    let a = proposed.max(previous + gap_ms)
    let b = a + duration.max(min_duration_ms)
    if b > LAST_MS {
      violations.push({ line: c.line, code: "range", })
      return reject(input, total, max_drift, violations)
    }
    let drift = (a - target_start).max(b - target_end)
    max_drift = max_drift.max(drift)
    if max_drift_ms >= 0 && drift > max_drift_ms {
      violations.push({ line: c.line, code: "drift_limit", })
    }
    previous = b
    if a == c.start_ms && b == c.end_ms {
      continue
    }
    edits.push({
      line: c.line,
      id: c.id,
      before_start: c.start_ms,
      before_end: c.end_ms,
      after_start: a,
      after_end: b,
      reasons,
    })
    // Copy the actual intervening characters, including CR, LF, spaces,
    // tabs, BOM, non-BMP text, speaker names, markup and positioning data.
    out.write_view(input[copied:c.start_at])
    out.write_string(timestamp(a, input[c.start_at + 8].to_int() == 46))
    out.write_view(input[c.start_at + 12:c.end_at])
    out.write_string(timestamp(b, input[c.end_at + 8].to_int() == 46))
    copied = c.end_at + 12
  }
  if !violations.is_empty() {
    return reject(input, total, max_drift, violations)
  }
  let output = if edits.is_empty() {
    input
  } else {
    out.write_view(input[copied:])
    out.to_string()
  }
  {
    ok: true,
    output,
    total,
    changed: edits.length(),
    max_drift_ms: max_drift,
    issues: [],
    edits,
  }
}

///|
/// JavaScript entry point. Return a JSON string to keep the ABI independent
/// of compiler-internal record and array representations.
#export_name("transform")
pub fn transform(
  input : String,
  min_duration_ms : Int32,
  gap_ms : Int32,
  shift_ms : Int32,
  max_drift_ms : Int32,
) -> String {
  @json.to_json(
    repair(input, min_duration_ms~, gap_ms~, shift_ms~, max_drift_ms~),
  ).stringify()
}
