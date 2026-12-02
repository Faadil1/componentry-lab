/** Advisory evolution of supplied concepts. No model calls, execution, scoring or selection authority. */
import { selectMechanismCards } from './mechanism-library'

export type EvidenceState = 'HYPOTHESIS' | 'OBSERVED' | 'CONTRADICTED'
export type Concept = {
  id: string; parentId: string | null; generation: number; name: string;
  family: string; mechanism: string; userConsequence: string; baseline: string;
  weakness: string; evidenceState: EvidenceState; evidenceNote: string;
  origin: 'HUMAN' | 'MODEL' | 'MIXED' | 'UNKNOWN'; transformation: string;
  needs: string; sourceIds: string[];
}
export type EvolutionSession = {
  problem: string; objective: string; constraints: string[]; humanSeed: string;
  concepts: Concept[]; focusIds: string[]; parkedIds: string[];
  nextIntent: 'MUTATE' | 'COMPARE' | 'STOP'; maxGeneration: number;
  ownerReason: string;
}
const OPS = ['CONSTRAINT_INVERSION','SCALE_TIME_ROLE_SHIFT','SCAMPER_TRANSFORMATION',
  'DESIGN_HEURISTIC_VARIATION','CONTRADICTION_RESOLUTION','STRUCTURAL_ANALOGY','CROSS_DOMAIN_RECOMBINATION']
const nonempty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0 && v.length <= 8000
const texts = (v: unknown): v is string[] => Array.isArray(v) && v.length <= 30 && v.every(nonempty)
export function planEvolution(session: EvolutionSession) {
  if (!session || !nonempty(session.problem) || !nonempty(session.objective) || !texts(session.constraints) ||
      !nonempty(session.humanSeed) || !nonempty(session.ownerReason) || !Array.isArray(session.concepts) ||
      !session.concepts.length || session.concepts.length > 30 || !texts(session.focusIds) || !texts(session.parkedIds) ||
      !Number.isInteger(session.maxGeneration) || session.maxGeneration < 1 || session.maxGeneration > 6 ||
      !['MUTATE','COMPARE','STOP'].includes(session.nextIntent)) throw Error('Invalid bounded evolution session')
  const byId = new Map<string, Concept>()
  for (const c of session.concepts) {
    if (!c || !nonempty(c.id) || byId.has(c.id) || !Number.isInteger(c.generation) || c.generation < 1 || c.generation > session.maxGeneration ||
        ![c.name,c.family,c.mechanism,c.userConsequence,c.baseline,c.weakness,c.evidenceNote,c.transformation,c.needs].every(nonempty) || !texts(c.sourceIds) ||
        !['HYPOTHESIS','OBSERVED','CONTRADICTED'].includes(c.evidenceState) || !['HUMAN','MODEL','MIXED','UNKNOWN'].includes(c.origin)) throw Error('Invalid concept record')
    if (c.parentId === null ? c.generation !== 1 : !nonempty(c.parentId)) throw Error('Invalid parent reference')
    byId.set(c.id,c)
  }
  for (const c of byId.values()) if (c.parentId !== null && byId.get(c.parentId)?.generation !== c.generation - 1) throw Error('Missing parent or invalid generation')
  const focus = new Set(session.focusIds), parked = new Set(session.parkedIds)
  if (focus.size !== session.focusIds.length || parked.size !== session.parkedIds.length || focus.size > 3 || [...focus,...parked].some(id=>!byId.has(id)) || [...focus].some(id=>parked.has(id))) throw Error('Invalid focus or parked set')
  if (session.nextIntent !== 'STOP' && !focus.size) throw Error('Focus required')
  const selected = session.focusIds.map(id=>byId.get(id)!)
  const canMutate = selected.filter(c=>c.generation < session.maxGeneration && c.evidenceState !== 'CONTRADICTED')
  const status = session.nextIntent === 'STOP' ? 'STOP_EXPLORATION_REQUESTED' : session.nextIntent === 'COMPARE' ? 'COMPARE_EXISTING_CONCEPTS' : canMutate.length ? 'MUTATION_BRIEFS_PREPARED' : 'STOP_OR_REFRAME_REQUIRED'
  const briefs = status === 'MUTATION_BRIEFS_PREPARED' ? canMutate.map(c=>({parentId:c.id, nextGeneration:c.generation+1,
    problem:session.problem, objective:session.objective, constraints:[...session.constraints], humanSeed:session.humanSeed,
    parentMechanism:c.mechanism, preserveUserConsequence:c.userConsequence, targetWeakness:c.weakness,
    baseline:c.baseline, parentEvidenceState:c.evidenceState, parentEvidenceNote:c.evidenceNote,
    parentOrigin:c.origin, inheritedSourceIds:[...c.sourceIds],
    mechanismCards:selectMechanismCards(c.needs, OPS),
    assignment:'Propose one focused transformation addressing the stated weakness and one materially different alternative only if useful. Preserve hard constraints, describe causal change and failure conditions. Do not assume source transfer or novelty is established.',
    returnFields:['new_id','parent_id','mechanism_family','transformation','user_consequence','simpler_baseline','remaining_weakness','evidence_note','origin','source_ids'], executionState:'NOT_EXECUTED'})) : []
  return {status, authority:'NONE', executionState:'NOT_EXECUTED', conceptLockAuthorized:false, buildAuthorized:false,
    ownerReason:session.ownerReason, maxGeneration:session.maxGeneration,
    lineage:session.concepts.map(c=>({id:c.id,parentId:c.parentId,generation:c.generation,origin:c.origin,transformation:c.transformation})),
    retainedConcepts:session.concepts.map(c=>({...c, disposition:focus.has(c.id)?'FOCUS':parked.has(c.id)?'PARKED':'RETAINED'})),
    briefs, comparison:selected.map(c=>({id:c.id,mechanism:c.mechanism,baseline:c.baseline,expectedConsequence:c.userConsequence,weakness:c.weakness,evidenceState:c.evidenceState,evidenceNote:c.evidenceNote})),
    nextAction:status==='MUTATION_BRIEFS_PREPARED'?'Owner may use briefs in the next authorized creative round.':status==='COMPARE_EXISTING_CONCEPTS'?'Compare against actual problem evidence, constraints and distinct alternatives using existing CORE-07; do not lock automatically.':'Preserve lineage and return to existing owner; no automatic further generation.'}
}
