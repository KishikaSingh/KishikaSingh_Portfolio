import { siteConfig } from "@/data/siteConfig";
import { profileData } from "@/data/profile";
import { skillsData } from "@/data/skills";
import { projectsData } from "@/data/projects";
import { leadershipData } from "@/data/experience";
import { certificationsData } from "@/data/certifications";
import { timelineData } from "@/data/timeline";
import {
  SiteConfigSchema,
  ProfileSchema,
  SkillItemSchema,
  ProjectItemSchema,
  LeadershipSchema,
  CertificationItemSchema,
  TimelineEventSchema,
} from "./schemas";

export function validateAllData() {
  try {
    SiteConfigSchema.parse(siteConfig);
    ProfileSchema.parse(profileData);
    skillsData.forEach((s) => SkillItemSchema.parse(s));
    projectsData.forEach((p) => ProjectItemSchema.parse(p));
    LeadershipSchema.parse(leadershipData);
    certificationsData.forEach((c) => CertificationItemSchema.parse(c));
    timelineData.forEach((t) => TimelineEventSchema.parse(t));
    return { success: true, message: "All data schemas validated successfully." };
  } catch (error) {
    console.error("Data validation failure:", error);
    return { success: false, error };
  }
}
