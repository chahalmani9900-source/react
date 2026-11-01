import { proteinProducts, creatineProducts, supplementInfo } from "../data/supplements.js";

export async function getProteinProducts() {
  return proteinProducts;
}

export async function getCreatineProducts() {
  return creatineProducts;
}

export async function getSupplementInfo() {
  return supplementInfo;
}
