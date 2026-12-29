import type { ArchitectureDesign } from "@/types/content";
import { authDesign } from "./authentication-authorization";
import { cloudDeployment } from "./cloud-deployment";
import { multiTenantSaas } from "./multi-tenant-saas";
import { photographyPlatform } from "./photography-management-platform";
import { posBookingSystem } from "./pos-booking-system";
import { mediaPipeline } from "./secure-media-pipeline";

/** Register each design here. Display order comes from its `order` field. */
export const architectureDesigns: ArchitectureDesign[] = [
  posBookingSystem,
  photographyPlatform,
  multiTenantSaas,
  cloudDeployment,
  authDesign,
  mediaPipeline,
];
