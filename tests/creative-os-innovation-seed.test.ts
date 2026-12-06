import { test } from "node:test"
import assert from "node:assert"
import {
  CREATIVE_DIVERGENCE_ORCHESTRATOR_ID,
  planEvolution,
  planInnovationDiscovery,
  runCreativeDivergenceOrchestrator
} from "../lib/creative-os/methods"
import type { HumanSeedRecord, Territory } from "../lib/creative-os/methods"

const signal = (kind: "PROBLEM" | "ENABLER", id: string) => ({
  id, kind, sourceTitle: "Synthetic source", sourceUrl: "https://example.org/" + id, sourceDate: "2026-12-01",
  observedClaim: "Synthetic observed claim", scope: "Synthetic scope", evidenceState: "SOURCE_EXCERPT_CHECKED" as const
})
const territory: Territory = {
  id: "T-SEED", name: "Synthetic territory", signals: [signal("PROBLEM", "p1"), signal("ENABLER", "e1")],
  targetUserHypothesis: "user", problemHypothesis: "problem", objective: "objective", currentBaselineHypothesis: "baseline",
  enablingMechanism: "enabler", whyNowHypothesis: "why now", constraints: ["constraint"], killingAssumption: "kill",
  cheapestCheck: "check", collisionQuestion: "collision", mechanismNeeds: "needs"
}
const orchestratorBase = { methodId: CREATIVE_DIVERGENCE_ORCHESTRATOR_ID, projectMode: "HACKATHON" as const,
  phase: "route" as const, capabilityGap: "creative-divergence", subjectDescription: "subject", subjectContext: "context" }
const provided: HumanSeedRecord = { status: "PROVIDED", seed: "a seed written by a person", provenance: "operator note, 2026-11-30" }

test("SEED-01 supplied seed and provenance reach every scout brief and the packet", () => {
  const result = planInnovationDiscovery({ ...territory, humanSeed: provided })
  assert.strictEqual(result.status, "EXPLORATORY_BRIEFS_PREPARED")
  assert.strictEqual(result.briefs.length, 5)
  for (const brief of result.briefs) {
    assert.strictEqual(brief.context.humanSeed, "a seed written by a person")
    assert.strictEqual(brief.context.humanSeedStatus, "PROVIDED")
    assert.strictEqual(brief.context.humanSeedProvenance, "operator note, 2026-11-30")
    assert.strictEqual(brief.context.humanSeedAbsenceReason, "NOT_APPLICABLE")
  }
  assert.deepStrictEqual(result.humanSeed, { status: "PROVIDED", seed: "a seed written by a person",
    provenance: "operator note, 2026-11-30", absenceReason: "NOT_APPLICABLE" })
  assert.strictEqual(result.humanSeedPreservation, "REQUIRED_AND_TRACEABLE")
})

test("SEED-02 provenance records origin only and grants nothing", () => {
  const result = planInnovationDiscovery({ ...territory, humanSeed: provided })
  assert.strictEqual(result.demand, "UNKNOWN")
  assert.strictEqual(result.novelty, "UNKNOWN")
  assert.strictEqual(result.authority, "NONE")
  assert.strictEqual(result.conceptLockAuthorized, false)
  assert.strictEqual(result.buildAuthorized, false)
})

test("SEED-03 only leading/trailing whitespace is normalized", () => {
  const result = planInnovationDiscovery({ ...territory,
    humanSeed: { status: "PROVIDED", seed: "  two  spaces\tand tab \n", provenance: "\n origin " } })
  assert.strictEqual(result.briefs[0].context.humanSeed, "two  spaces\tand tab")
  assert.strictEqual(result.briefs[0].context.humanSeedProvenance, "origin")
})

test("SEED-04 a genuine absence is explicit and distinct from an unrecorded seed", () => {
  const absent = planInnovationDiscovery({ ...territory,
    humanSeed: { status: "ABSENT_CONFIRMED", reason: "technology-first exploration" } })
  assert.strictEqual(absent.briefs[0].context.humanSeed, "NONE_PROVIDED")
  assert.strictEqual(absent.briefs[0].context.humanSeedStatus, "ABSENT_CONFIRMED")
  assert.strictEqual(absent.briefs[0].context.humanSeedAbsenceReason, "technology-first exploration")
  assert.strictEqual(absent.humanSeedPreservation, "NOT_APPLICABLE")

  const legacy = planInnovationDiscovery(territory)
  assert.strictEqual(legacy.briefs[0].context.humanSeed, "NONE_PROVIDED")
  assert.strictEqual(legacy.briefs[0].context.humanSeedStatus, "NOT_RECORDED")
  assert.strictEqual(legacy.humanSeed.status, "NOT_RECORDED")
  assert.strictEqual(legacy.humanSeedPreservation, "NOT_APPLICABLE")
})

test("SEED-05 the seed survives a research-gap return and per-scout mechanism needs", () => {
  const gap = planInnovationDiscovery({ ...territory, signals: [signal("PROBLEM", "p1")], humanSeed: provided })
  assert.strictEqual(gap.status, "RESEARCH_GAPS")
  assert.strictEqual(gap.briefs.length, 0)
  assert.strictEqual(gap.humanSeed.seed, "a seed written by a person")
  assert.strictEqual(gap.humanSeed.provenance, "operator note, 2026-11-30")

  const scoped = planInnovationDiscovery({ ...territory, humanSeed: provided, scoutNeeds: { INVERSION_SCOUT: "specific need" } })
  const inversion = scoped.briefs.find(brief => brief.scout === "INVERSION_SCOUT")!
  assert.strictEqual(inversion.context.mechanismNeeds, "specific need")
  assert.strictEqual(inversion.context.humanSeed, "a seed written by a person")
})

test("SEED-06 malformed or ambiguous seed records fail closed", () => {
  const bad = [
    { status: "PROVIDED", seed: "", provenance: "p" },
    { status: "PROVIDED", seed: "   ", provenance: "p" },
    { status: "PROVIDED", seed: "s", provenance: "" },
    { status: "PROVIDED", seed: "s" },
    { status: "PROVIDED", seed: "NONE_PROVIDED", provenance: "p" },
    { status: "PROVIDED", seed: "x".repeat(4001), provenance: "p" },
    { status: "ABSENT_CONFIRMED", reason: "" },
    { status: "MAYBE", seed: "s", provenance: "p" },
    null
  ]
  for (const record of bad) {
    assert.throws(() => planInnovationDiscovery({ ...territory, humanSeed: record as unknown as HumanSeedRecord }),
      /Invalid human seed record/)
  }
})

test("SEED-07 orchestrator gate semantics are unchanged and provenance is carried when supplied", () => {
  const base = orchestratorBase
  const seeded = runCreativeDivergenceOrchestrator({ ...base,
    supplementaryFields: { problemFrame: "p", humanSeed: "seed A", humanSeedProvenance: "workshop note" } })
  assert.strictEqual(seeded.result.rawOutputs.humanSeedPreservation, "REQUIRED_AND_TRACEABLE")
  const briefs = JSON.parse(seeded.result.rawOutputs.scoutBriefs)
  assert.ok(briefs.length > 0)
  for (const brief of briefs) {
    assert.strictEqual(brief.context.humanSeed, "seed A")
    assert.strictEqual(brief.context.humanSeedProvenance, "workshop note")
  }
  const unseeded = runCreativeDivergenceOrchestrator({ ...base, supplementaryFields: { problemFrame: "p" } })
  assert.strictEqual(unseeded.result.rawOutputs.humanSeedPreservation, "NOT_APPLICABLE")
})

test("SEED-08 a caller cannot declare PROVIDED without a seed", () => {
  const result = runCreativeDivergenceOrchestrator({ ...orchestratorBase,
    supplementaryFields: { problemFrame: "p", humanSeedStatus: "PROVIDED", humanSeedProvenance: "spoofed" } })
  const briefs = JSON.parse(result.result.rawOutputs.scoutBriefs)
  assert.strictEqual(briefs[0].context.humanSeedStatus, "NOT_RECORDED")
  assert.strictEqual(briefs[0].context.humanSeedProvenance, "NOT_RECORDED")
})

test("SEED-09 the discovered seed can continue unchanged into concept evolution", () => {
  const discovery = planInnovationDiscovery({ ...territory, humanSeed: provided })
  const evolution = planEvolution({ problem: "problem", objective: "objective", constraints: ["constraint"],
    humanSeed: discovery.humanSeed.seed!, ownerReason: "authorized next round", focusIds: ["c1"], parkedIds: [],
    nextIntent: "MUTATE", maxGeneration: 2,
    concepts: [{ id: "c1", parentId: null, generation: 1, name: "n", family: "f", mechanism: "m", userConsequence: "u",
      baseline: "b", weakness: "w", evidenceState: "HYPOTHESIS", evidenceNote: "e", origin: "HUMAN",
      transformation: "t", needs: "n", sourceIds: ["p1"] }] })
  assert.strictEqual(evolution.status, "MUTATION_BRIEFS_PREPARED")
  assert.strictEqual(evolution.briefs[0].humanSeed, "a seed written by a person")
  assert.strictEqual(evolution.briefs[0].parentOrigin, "HUMAN")
})
