// AIRD-1325 heavy-lane syncer proof (AWS/EKS, 2026-06-25).
// Adds a new entity AND a resolved intra-repo import/call edge to exercise the Memgraph code graph.
import { aird1324DevReingestProofMarker } from './aird1324_reingest_proof'

export function heavyLaneReingestProofEks0625(): string {
  aird1324DevReingestProofMarker()
  return 'heavy-lane-eks-reingest-proof-0625'
}