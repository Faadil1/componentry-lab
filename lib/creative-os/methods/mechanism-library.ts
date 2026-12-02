/** Offline, advisory seed library. No network, source verification, or creative execution. */
export interface MechanismCard {
  id: string; domain: string; name: string; needs: string[]; operators: string[]
  source: {title: string; url: string; type: string}; mechanism: string; relations: string[]
  transferQuestion: string; limits: string; example: string
  sourceEvidenceState: "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED"
  authority: "NONE"; novelty: "UNKNOWN"
}

export const MECHANISM_LIBRARY: readonly MechanismCard[] = [
  {
    "id": "BIO-HOMEOSTASIS",
    "domain": "Biology",
    "name": "Negative-feedback homeostasis",
    "needs": [
      "feedback",
      "adaptation",
      "stability"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "CROSS_DOMAIN_RECOMBINATION",
      "CONSTRAINT_INVERSION"
    ],
    "source": {
      "title": "OpenStax Biology 2e — 33.3 Homeostasis",
      "url": "https://openstax.org/books/biology-2e/pages/33-3-homeostasis",
      "type": "textbook"
    },
    "mechanism": "A measured variable moving away from a regulated range evokes a response that tends to counteract the deviation.",
    "relations": [
      "regulated variable → sensor → corrective response",
      "response changes variable; later observation closes loop"
    ],
    "transferQuestion": "What product variable can be observed and corrected without overriding user intent?",
    "limits": "Requires meaningful measurements, bounded intervention and suitable feedback timing; noisy signals or delayed corrections can destabilize the system. A human preference is not a fixed physiological set point.",
    "example": "Adjust the difficulty of a practice task in response to observed comprehension, with a learner override; not financial personalization.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "BIO-BET-HEDGING",
    "domain": "Evolutionary biology",
    "name": "Diversification under uncertain conditions",
    "needs": [
      "uncertainty",
      "diversity",
      "resilience"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "CROSS_DOMAIN_RECOMBINATION",
      "SCALE_TIME_ROLE_SHIFT"
    ],
    "source": {
      "title": "Microbial bet-hedging: the power of being different (2015)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26025019/",
      "type": "research review abstract"
    },
    "mechanism": "Under some fluctuating conditions, heterogeneous strategies spread risk at a potential cost to performance in any particular environment.",
    "relations": [
      "different strategies → different responses to environment",
      "environment changes → relative outcomes change"
    ],
    "transferQuestion": "What distinct reversible strategies remain useful if the assumed future turns out to be wrong?",
    "limits": "Biological fitness is not business utility; benefits depend on environmental dynamics and costs. Diversity alone is not proof of robustness or creativity.",
    "example": "Keep alternative lesson scenario paths available until the learner reveals a misconception; do not branch every workflow unnecessarily.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "IND-JIDOKA",
    "domain": "Manufacturing",
    "name": "Jidoka: stop on abnormality",
    "needs": [
      "error_containment",
      "quality",
      "resilience"
    ],
    "operators": [
      "CONVENTION_INVERSION",
      "ANTI_TROPE_OPPOSITION",
      "STRUCTURAL_ANALOGY",
      "CROSS_DOMAIN_RECOMBINATION"
    ],
    "source": {
      "title": "Toyota Production System — Jidoka",
      "url": "https://global.toyota/en/company/vision-and-philosophy/production-system/",
      "type": "primary organization description"
    },
    "mechanism": "Detect an abnormal condition and stop the affected operation so that defects do not propagate; make the problem available for correction.",
    "relations": [
      "abnormality detected → bounded operation stops",
      "operator investigates → authorized recovery"
    ],
    "transferQuestion": "Which otherwise automatic transition should pause, and how does the pause itself help the user?",
    "limits": "A stop does not diagnose root cause; false alarms and unnecessary global stops add friction. Preserve existing authority and recovery paths.",
    "example": "Pause an educational simulation at a mistaken assumption and expose its consequence before a learner continues.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "STAT-CONTROL-CHART",
    "domain": "Statistics",
    "name": "Control-chart signals",
    "needs": [
      "evidence",
      "variation",
      "quality",
      "stability"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "DESIGN_HEURISTIC_VARIATION",
      "CROSS_DOMAIN_RECOMBINATION"
    ],
    "source": {
      "title": "NIST/SEMATECH e-Handbook — What are Control Charts?",
      "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm",
      "type": "technical handbook"
    },
    "mechanism": "Compare sequential process measurements with appropriate control limits; an unusual signal can prompt investigation of a special cause.",
    "relations": [
      "baseline variation → control limits",
      "new observation → signal → investigate"
    ],
    "transferQuestion": "Which repeated measurement should trigger investigation rather than an immediate reaction to every fluctuation?",
    "limits": "Control limits are not specification limits. Dependence, changing populations, limited samples and bad baselines can invalidate signals. Do not import generic thresholds into the target.",
    "example": "Flag a production process change for review, rather than interpreting one noisy audience metric as proof of a creative failure.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "ECO-ADAPTIVE-MANAGEMENT",
    "domain": "Ecology and resource management",
    "name": "Adaptive management",
    "needs": [
      "feedback",
      "uncertainty",
      "learning",
      "evidence"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "CROSS_DOMAIN_RECOMBINATION",
      "SCALE_TIME_ROLE_SHIFT",
      "DESIGN_HEURISTIC_VARIATION"
    ],
    "source": {
      "title": "USGS — Structured Decision Making",
      "url": "https://www.usgs.gov/centers/eesc/science/structured-decision-making",
      "type": "agency methodology"
    },
    "mechanism": "For recurring decisions, choose an action based on objectives and uncertainty, monitor outcomes and use observations to update later decisions.",
    "relations": [
      "objective + uncertain model → action",
      "monitor outcome → update understanding → later action"
    ],
    "transferQuestion": "Which reversible recurring decision can produce useful learning while advancing the user’s actual objective?",
    "limits": "Not every decision is repeatable or reversible; monitoring must distinguish effects from noise. Learning is in service of the objective, not endless experimentation.",
    "example": "Let a learner try a hypothetical budgeting decision, observe a later consequence, and revise the next scenario.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "ECON-DEFERRED-ACCEPTANCE",
    "domain": "Market design",
    "name": "Deferred acceptance",
    "needs": [
      "coordination",
      "matching",
      "allocation",
      "commitment"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "CROSS_DOMAIN_RECOMBINATION",
      "CONVENTION_INVERSION"
    ],
    "source": {
      "title": "When do reforms meet fairness concerns in school admissions? — deferred acceptance procedure",
      "url": "https://link.springer.com/article/10.1007/s00355-024-01578-3",
      "type": "research article (algorithm description)"
    },
    "mechanism": "Participants make proposals and provisionally hold acceptable options while rejecting others; repeated rounds precede final matching.",
    "relations": [
      "preferences + capacity → proposals",
      "provisional holds + rejections → further proposals → final allocation"
    ],
    "transferQuestion": "Which allocation becomes better when tentative matches can change before commitment?",
    "limits": "Stability is conditional on the matching model and preferences, not universal fairness, efficiency or strategic truthfulness. Do not assume the algorithm fits dynamic contracts.",
    "example": "Match fictional project roles and preferences in a classroom exercise; explain why immediate first-come allocation can differ.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "TEL-ERASURE-CODING",
    "domain": "Telecommunications",
    "name": "Forward erasure correction",
    "needs": [
      "resilience",
      "information_loss",
      "recovery"
    ],
    "operators": [
      "STRUCTURAL_ANALOGY",
      "ANALOGICAL_TRANSFER",
      "CROSS_DOMAIN_RECOMBINATION",
      "CONSTRAINT_INVERSION"
    ],
    "source": {
      "title": "RFC 8680 — Forward Error Correction Framework Extension to Sliding Window Codes",
      "url": "https://www.rfc-editor.org/rfc/rfc8680.html",
      "type": "technical specification"
    },
    "mechanism": "Generate repair symbols from source symbols; when sufficient usable information arrives, the decoder can recover missing source data under the code’s conditions.",
    "relations": [
      "source symbols → encoded repair symbols",
      "missing source + sufficient received symbols → recover original data"
    ],
    "transferQuestion": "What explicit redundancy allows reconstruction when part of an information object is missing?",
    "limits": "Requires appropriate encoding, sufficient independent information and integrity assumptions. Analogy is not permission to hallucinate missing facts or reconstruct secrets.",
    "example": "A creative storyboard handoff carries explicit versioned references and necessary recovery metadata; unknown source facts remain unknown.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  },
  {
    "id": "ENG-TRADE-STUDY",
    "domain": "Systems engineering",
    "name": "Comparative trade study",
    "needs": [
      "tradeoffs",
      "constraints",
      "decision",
      "evidence"
    ],
    "operators": [
      "DESIGN_HEURISTIC_VARIATION",
      "CONTRADICTION_RESOLUTION",
      "STRUCTURAL_ANALOGY",
      "CROSS_DOMAIN_RECOMBINATION",
      "SCALE_TIME_ROLE_SHIFT"
    ],
    "source": {
      "title": "NASA Systems Engineering Handbook — 6.8 Decision Analysis",
      "url": "https://www.nasa.gov/reference/6-8-decision-analysis/",
      "type": "agency engineering guidance"
    },
    "mechanism": "Define decision objectives and constraints, compare alternatives using relevant evidence and uncertainty, and choose a justified direction.",
    "relations": [
      "objectives + constraints → alternative designs",
      "comparative evidence + uncertainty → reasoned selection"
    ],
    "transferQuestion": "What meaningful alternative would change our decision, and what tradeoff must remain visible?",
    "limits": "A decision matrix cannot rescue weak requirements or invented data. Do not treat weights or numerical rankings as objective truth; a simpler alternative may dominate.",
    "example": "Compare interactive simulation, guided explanation and an offline exercise for a learning objective before committing to a complex architecture.",
    "sourceEvidenceState": "SOURCE_DESCRIPTION_CHECKED_TRANSFER_UNTESTED",
    "authority": "NONE",
    "novelty": "UNKNOWN"
  }
]

/** Explicit functional needs only. Return up to two advisory cards compatible with the selected operators. */
export function selectMechanismCards(rawNeeds: string | undefined, operators: readonly string[]) {
  const needs = new Set((rawNeeds ?? "").split(/[,|]/).map(x => x.trim().toLowerCase()).filter(Boolean))
  if (!needs.size || !operators.length) return []
  return MECHANISM_LIBRARY
    .map(card => ({card, matchedNeeds: card.needs.filter(need => needs.has(need))}))
    .filter(item => item.matchedNeeds.length > 0 && item.card.operators.some(op => operators.includes(op)))
    .sort((a, b) => b.matchedNeeds.length - a.matchedNeeds.length || (a.card.id < b.card.id ? -1 : 1))
    .slice(0, 2)
    .map(({card, matchedNeeds}) => ({...card, matchedNeeds, selection: "EXPLICIT_TAG_MATCH_NOT_SEMANTIC_PROOF" as const}))
}
