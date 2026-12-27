///|
/// A finding refers to the original timing lines. related_line is zero
/// for a single-cue finding. amount_ms measures the local discrepancy.
#derive(ToJson)
pub(all) struct Finding {
  line : Int32
  code : String
  related_line : Int32
  amount_ms : Int32
}

///|
#derive(ToJson)
pub(all) struct Audit {
  total : Int32
  issues : Array[Issue]
  findings : Array[Finding]
}

///|
/// Inspect original intervals without simulating cascading movement.
/// Findings are advisory. A duplicate ID or overlapping dialogue may be
/// intentional. For each temporal conflict, cite one controlling predecessor.
pub fn audit(
  source : String,
  min_duration_ms~ : Int32 = 400,
  gap_ms~ : Int32 = 40,
) -> Audit {
  if min_duration_ms < 1 ||
    min_duration_ms > 3600000 ||
    gap_ms < 0 ||
    gap_ms > 3600000 {
    return {
      total: 0,
      issues: [{ line: 0, code: "bad_options", }],
      findings: [],
    }
  }
  let data = scan(source)
  let total = data.cues.length()
  if !data.issues.is_empty() {
    return { total, issues: data.issues, findings: [], }
  }
  let findings : Array[Finding] = []
  let ids : Map[String, Int32] = Map([])
  let mut prior_line = 0
  let mut prior_start = 0
  for c in data.cues {
    let line = c.line
    let a = c.start_ms.min(c.end_ms)
    let b = c.start_ms.max(c.end_ms)
    if c.start_ms > c.end_ms {
      findings.push({
        line,
        code: "reversed",
        related_line: 0,
        amount_ms: b - a,
      })
    }
    if b - a < min_duration_ms {
      findings.push({
        line,
        code: "short",
        related_line: 0,
        amount_ms: min_duration_ms - (b - a),
      })
    }
    if a < prior_start {
      findings.push({
        line,
        code: "out_of_order",
        related_line: prior_line,
        amount_ms: prior_start - a,
      })
    }
    if ids.get(c.id) is Some(first) {
      findings.push({
        line,
        code: "duplicate_id",
        related_line: first,
        amount_ms: 0,
      })
    } else {
      ids[c.id] = line
    }
    prior_line = line
    prior_start = a
  }
  // Sorting only this local scan prevents a later, entirely earlier cue
  // being labelled an overlap. A running maximum catches nested intervals.
  data.cues.sort_by(fn(left, right) {
    let delta = left.start_ms.min(left.end_ms) -
      right.start_ms.min(right.end_ms)
    if delta == 0 {
      left.line - right.line
    } else {
      delta
    }
  })
  let mut frontier = -gap_ms
  let mut owner = 0
  for c in data.cues {
    let a = c.start_ms.min(c.end_ms)
    let b = c.start_ms.max(c.end_ms)
    if a < frontier {
      findings.push({
        line: c.line,
        code: "overlap",
        related_line: owner,
        amount_ms: frontier - a,
      })
    } else if a < frontier + gap_ms {
      findings.push({
        line: c.line,
        code: "gap",
        related_line: owner,
        amount_ms: frontier + gap_ms - a,
      })
    }
    if owner == 0 || b > frontier {
      frontier = b
      owner = c.line
    }
  }
  { total, issues: [], findings, }
}
