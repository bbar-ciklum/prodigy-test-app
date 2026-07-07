// AIRD-1325 heavy-lane syncer proof (GCP/GKE, 2026-07-07).
// New entity + a resolved intra-repo import/call edge (imports the EKS proof fn).
import { heavyLaneReingestProofEks0625 } from './heavy_lane_reingest_proof_eks0625'

export function heavyLaneReingestProofGke0707(): string {
  heavyLaneReingestProofEks0625()
  return 'heavy-lane-gke-reingest-proof-0707'
}