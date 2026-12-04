import { test } from "node:test"
import assert from "node:assert"
import {
  CREATIVE_DIVERGENCE_ORCHESTRATOR_ID,
  DIVERGENCE_OPERATOR_FAMILIES,
  METHOD_RUNTIME_CONTEXT,
  runCreativeDivergenceOrchestrator
} from "../lib/creative-os/methods"

const input = {
  methodId: CREATIVE_DIVERGENCE_ORCHESTRATOR_ID,
  projectMode: "HACKATHON" as const,
  phase: "route" as const,
  subjectDescription: "Generate materially distinct solution mechanisms",
  subjectContext: "Concept development before selection",
  capabilityGap: "creative-divergence",
  supplementaryFields: {
    humanSeed: "membership card as belonging artifact",
    requestedScoutCount: "5"
  }
}

test("candidate is runtime discoverable", () => {
  assert.ok(METHOD_RUNTIME_CONTEXT.methods.has(CREATIVE_DIVERGENCE_ORCHESTRATOR_ID))
})

test("orchestrator preserves isolated first pass and delayed critique", () => {
  const result = runCreativeDivergenceOrchestrator(input)
  assert.strictEqual(result.status, "COMPLETE")
  assert.strictEqual(result.allGatesPassed, true)
  assert.strictEqual(result.result.rawOutputs.firstPassPeerVisibility, "FORBIDDEN")
  assert.strictEqual(result.result.rawOutputs.firstPassCommunicationTopology, "ISOLATED_PARALLEL_BRANCHES")
  assert.strictEqual(result.result.rawOutputs.criticTiming, "AFTER_DIVERGENCE_ONLY")
  assert.strictEqual(result.result.rawOutputs.agentCountIsDiversityProxy, "false")
})

test("fanout stays bounded and human seed stays traceable", () => {
  const result = runCreativeDivergenceOrchestrator(input)
  assert.strictEqual(result.result.rawOutputs.scoutCount, "5")
  assert.strictEqual(result.result.rawOutputs.humanSeedPreservation, "REQUIRED_AND_TRACEABLE")
  assert.strictEqual(result.result.rawOutputs.pureRandomStimulusDefault, "REJECTED")
  assert.strictEqual(result.result.rawOutputs.frankensteinMergeDefault, "FORBIDDEN")
})

test("lower-tier operator families are available without external dependency adoption", () => {
  assert.ok(DIVERGENCE_OPERATOR_FAMILIES.includes("SCAMPER_TRANSFORMATION"))
  assert.ok(DIVERGENCE_OPERATOR_FAMILIES.includes("CONTRADICTION_RESOLUTION"))
  assert.ok(DIVERGENCE_OPERATOR_FAMILIES.includes("DESIGN_HEURISTIC_VARIATION"))
  const result = runCreativeDivergenceOrchestrator(input)
  assert.strictEqual(result.result.rawOutputs.externalDependenciesAdopted, "NONE")
})

test("V4 contextual briefs preserve the human seed and are not execution evidence", () => {
  const result = runCreativeDivergenceOrchestrator({
    ...input,
    supplementaryFields: {
      ...input.supplementaryFields,
      mechanismNeeds: "tradeoffs,feedback",
      mechanismNeeds_FRAME_SCOUT: "tradeoffs"
    }
  })
  const briefs = JSON.parse(result.result.rawOutputs.scoutBriefs)
  assert.strictEqual(result.status, "COMPLETE")
  assert.strictEqual(result.allGatesPassed, true)
  assert.strictEqual(result.isReadOnly, true)
  assert.strictEqual(result.sideEffects, null)
  assert.strictEqual(result.result.rawOutputs.ideationExecutionState, "BRIEFS_PREPARED_NOT_EXECUTED")
  assert.strictEqual(briefs.length, 5)
  for (const brief of briefs) {
    assert.strictEqual(brief.status, "READY_FOR_AUTHORIZED_SCOUT")
    assert.strictEqual(brief.executionState, "NOT_EXECUTED")
    assert.strictEqual(brief.context.humanSeed, input.supplementaryFields.humanSeed)
    assert.strictEqual(brief.peerConcepts, "NOT_INCLUDED")
    assert.ok(brief.mechanismCards.length <= 2)
    assert.match(brief.assignment, /candidate signature action, object, interaction or rule/)
    assert.match(brief.assignment, /first-use path/)
    assert.match(brief.assignment, /remove the signature/)
    assert.match(brief.assignment, /never hide material consent/)
    assert.match(brief.assignment, /Do not force a product signature on non-product work/)
    assert.match(brief.assignment, /no judge simulation or generated brief proves actual usability/)
    assert.ok(brief.expectedOutput.includes("visible_user_consequence"))
    assert.match(brief.assignment, /recognizable next action and expected effect/)
    assert.match(brief.assignment, /same domain rules/)
    assert.match(brief.assignment, /not the flashiest UI or smallest click count/)
    assert.match(brief.assignment, /never fake success/)
    assert.match(brief.assignment, /uncoached representative user task/)
    assert.match(brief.assignment, /not independent user evidence/)
    assert.match(brief.assignment, /TRACE when applicable/)
    assert.match(brief.assignment, /PBPD owns implementation/)
  }
})

test("V4 prohibited operators do not produce executable briefs", () => {
  const result = runCreativeDivergenceOrchestrator({
    ...input,
    supplementaryFields: {
      ...input.supplementaryFields,
      prohibitedOperators: DIVERGENCE_OPERATOR_FAMILIES.join(",")
    }
  })
  const briefs = JSON.parse(result.result.rawOutputs.scoutBriefs)
  assert.strictEqual(briefs.length, 5)
  for (const brief of briefs) {
    assert.strictEqual(brief.status, "NO_COMPATIBLE_OPERATOR")
    assert.strictEqual(brief.executionState, "NOT_EXECUTED")
    assert.strictEqual(brief.mechanismCards.length, 0)
    assert.doesNotMatch(brief.assignment, /candidate signature action|uncoached representative user task/)
  }
})
