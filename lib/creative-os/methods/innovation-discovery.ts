/** Convert existing research handoffs into advisory ideation inputs. No collection, network, verification or product authority. */
import { buildIdeationBriefs, DEFAULT_BRIEF_OPERATORS } from './ideation-briefs'

export interface ResearchSignal {
  id: string; kind: 'PROBLEM' | 'ENABLER'; sourceTitle: string; sourceUrl: string;
  sourceDate: string; observedClaim: string; scope: string;
  evidenceState: 'SOURCE_EXCERPT_CHECKED' | 'UNVERIFIED';
}
export interface Territory {
  id: string; name: string; signals: ResearchSignal[]; targetUserHypothesis: string;
  problemHypothesis: string; objective: string; currentBaselineHypothesis: string;
  enablingMechanism: string; whyNowHypothesis: string; constraints: string[];
  killingAssumption: string; cheapestCheck: string; collisionQuestion: string;
  mechanismNeeds: string; scoutNeeds?: Record<string,string>;
}
const SCOUTS = ['FRAME_SCOUT','ANALOGY_SCOUT','INVERSION_SCOUT','CROSS_DOMAIN_SCOUT','MECHANISM_MUTATION_SCOUT'] as const
const text = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0 && v.length <= 4000
function https(v: unknown): boolean {
  if (!text(v)) return false
  try { const url = new URL(v); return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password } catch { return false }
}
export function planInnovationDiscovery(t: Territory) {
  if (!t || ![t.id,t.name,t.targetUserHypothesis,t.problemHypothesis,t.objective,t.currentBaselineHypothesis,t.enablingMechanism,t.whyNowHypothesis,t.killingAssumption,t.cheapestCheck,t.collisionQuestion,t.mechanismNeeds].every(text) ||
      !Array.isArray(t.constraints) || !t.constraints.length || t.constraints.length > 20 || !t.constraints.every(text) ||
      !Array.isArray(t.signals) || t.signals.length > 12) throw Error('Invalid bounded territory input')
  const ids = new Set<string>()
  for (const s of t.signals) {
    if (!s || ![s.id,s.sourceTitle,s.sourceDate,s.observedClaim,s.scope].every(text) || !https(s.sourceUrl) || ids.has(s.id) ||
      !['PROBLEM','ENABLER'].includes(s.kind) || !['SOURCE_EXCERPT_CHECKED','UNVERIFIED'].includes(s.evidenceState)) throw Error('Invalid signal record')
    ids.add(s.id)
  }
  const checked = t.signals.filter(s=>s.evidenceState==='SOURCE_EXCERPT_CHECKED')
  const gaps = (['PROBLEM','ENABLER'] as const).filter(k=>!checked.some(s=>s.kind===k))
  const fields: Record<string,string> = {
    problemFrame: t.problemHypothesis, projectObjective: t.objective, domain:t.name,
    humanSeed:'NONE_PROVIDED', knownTropes:'UNKNOWN — verify prior art; consider the stated baseline first.',
    trustConstraints:t.constraints.join(' | '), feasibilityConstraints:`Investigate only. Killing assumption: ${t.killingAssumption}. Cheapest check: ${t.cheapestCheck}.`,
    mechanismNeeds:t.mechanismNeeds,
    mechanismEvidence:JSON.stringify(t.signals.map(s=>({id:s.id,kind:s.kind,source:s.sourceUrl,date:s.sourceDate,claim:s.observedClaim,scope:s.scope,callerEvidenceState:s.evidenceState})))
  }
  if(t.scoutNeeds) for(const [role,needs] of Object.entries(t.scoutNeeds)) {
    if(!SCOUTS.includes(role as typeof SCOUTS[number]) || typeof needs !== 'string' || needs.length>500) throw Error('Invalid scout needs')
    fields['mechanismNeeds_'+role]=needs
  }
  const status = gaps.length ? 'RESEARCH_GAPS' : 'EXPLORATORY_BRIEFS_PREPARED'
  return { territoryId:t.id, status, authority:'NONE', executionState:'NOT_EXECUTED',
    demand:'UNKNOWN', novelty:'UNKNOWN', feasibility:'UNKNOWN', problemLockAuthorized:false, conceptLockAuthorized:false, buildAuthorized:false,
    evidenceBoundary:'Evidence state is caller supplied; not independently verified by this module. General signals do not prove the proposed user job or demand.',
    signals:t.signals.map(s=>({...s})), hypotheses:{targetUser:t.targetUserHypothesis,problem:t.problemHypothesis,baseline:t.currentBaselineHypothesis,enablingMechanism:t.enablingMechanism,whyNow:t.whyNowHypothesis},
    gaps:gaps.map(kind=>`Missing checked ${kind} source description; ask existing research owner to fill gap.`),
    killingAssumption:t.killingAssumption, cheapestCheck:t.cheapestCheck, collisionQuestion:t.collisionQuestion,
    briefs:gaps.length?[]:buildIdeationBriefs({subjectDescription:t.problemHypothesis,subjectContext:`Target user hypothesis: ${t.targetUserHypothesis}. Baseline hypothesis: ${t.currentBaselineHypothesis}. Enabler hypothesis: ${t.enablingMechanism}. Why now hypothesis: ${t.whyNowHypothesis}. No concept selected.`,supplementaryFields:fields},SCOUTS,DEFAULT_BRIEF_OPERATORS),
    nextAction:gaps.length?'Return to existing research owner; do not infer missing evidence.':'Existing owner may use briefs for exploratory divergence; validate target workflow, baseline, killing assumption and collision before any existing concept lock.' }
}
