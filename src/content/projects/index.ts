import type { Project } from "@/types/content";
import { acs } from "./automated-challan-system";
import { armedForces } from "./armed-forces-payroll";
import { clinical } from "./clinical-trial-applications";
import { cpi } from "./cpi-payment-system";
import { designer } from "./designer-collaboration-platform";
import { funlab } from "./funlab-booking-platform";
import { houseLoan } from "./government-house-loan-services";
import { payroll } from "./government-payroll-management";
import { lssc } from "./lssc-coaching";
import { werribee } from "./werribee-auto-electrician";
import { ibas } from "./ibas-integrated-budget-accounting";
import { gateway } from "./payment-gateway-integration";
import { photography } from "./photography-management-platform";
import { posBooking } from "./pos-booking-management-system";
import { pension } from "./provident-fund-pension-workflows";
import { strata } from "./strata-management-system";

/** Register each project here. Display order comes from its `order` field. */
export const projects: Project[] = [
  posBooking,
  photography,
  werribee,
  lssc,
  ibas,
  acs,
  funlab,
  armedForces,
  payroll,
  pension,
  houseLoan,
  designer,
  gateway,
  cpi,
  clinical,
  strata,
];
