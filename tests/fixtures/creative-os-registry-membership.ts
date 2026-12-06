/**
 * Intended canonical membership of RESOURCE_REGISTRY, declared once.
 *
 * Tests assert the registry equals this list exactly, so adding, removing or renaming a resource
 * has to be a deliberate change here (with its execution evidence), never a silent count bump.
 * Last change: res_creative_divergence_orchestrator, registered in 8e63059 and reclassified
 * CORE_METHOD -> SKILL (TEST_CANDIDATE) in 437516e; it projects to the RESOURCE kind, not METHOD.
 */
export const EXPECTED_REGISTRY_IDS = [
  "res_sacred_rules_breaker",
  "res_somatic_response_design",
  "res_relationship_preserving_abstraction",
  "res_cognitive_metaphor_illustrator",
  "res_physical_situation_storyboarder",
  "res_library_first_composition_router",
  "res_creative_divergence_orchestrator",
  "res_ai_camera_movements",
  "res_cinematography_intelligence_layer",
  "res_remocn",
  "res_originkit",
  "res_cineprompt",
  "res_ai_world_builder",
  "res_open_kimi_ppt",
  "res_tait_crt_interface_skill",
  "res_video_shotcraft",
  "res_gbro_collage_b_roll",
  "res_openmontage",
  "res_awesome_claude_code_skills",
  "res_helloianneo_ecosystem",
  "res_yummy_design_sprint"
] as const

export const EXPECTED_REGISTRY_COUNT = EXPECTED_REGISTRY_IDS.length
