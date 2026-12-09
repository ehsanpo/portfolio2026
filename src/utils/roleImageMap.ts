// src/utils/roleImageMap.ts
// Utility to map role image paths to imported images

import type { ImageMetadata } from "astro";

import seniorEngineer from "@/assets/roles/Senior Software Engineer.png";
import productEngineer from "@/assets/roles/Product Engineer.png";
import engineeringManager from "@/assets/roles/Engineering Manage.png";
import devops from "@/assets/roles/devops.png";
import musicProduction from "@/assets/roles/Music Production.png";
import productDesigner from "@/assets/roles/Product Designer .png";

const imageMap: Record<string, ImageMetadata> = {
  "/img/roles/Senior Software Engineer.png": seniorEngineer,
  "/img/roles/Product Engineer.png": productEngineer,
  "/img/roles/Engineering Manage.png": engineeringManager,
  "/img/roles/devops.png": devops,
  "/img/roles/Music Production.png": musicProduction,
  "/img/roles/Product Designer .png": productDesigner,
  "/img/roles/product-designer.png": productDesigner,
};

const slugImageMap: Record<string, ImageMetadata> = {
  "senior-software-engineer": seniorEngineer,
  "devops-cloud-engineer": devops,
  "engineering-manager": engineeringManager,
  "product-engineer": productEngineer,
  "ui-designer": productDesigner,
  "music-production-technologist": musicProduction,
};

export function getRoleImage(imagePath: string): ImageMetadata | undefined {
  return imageMap[imagePath];
}

export function getRoleImageBySlug(slug: string): ImageMetadata | undefined {
  return slugImageMap[slug];
}
