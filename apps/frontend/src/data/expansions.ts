import { findPackByCode } from "./packs";

export const ALL_EXPANSIONS = [
  { name: "Taming the Elements", codes: ["SD3", "FET", "SD4"] },
  { name: "Cry of the Ancients", codes: ["SD1", "RDS", "SD2"] },
  { name: "Hallowed Spirits", codes: ["SOD", "TP5", "DB1"] },
  { name: "Bending Order", codes: ["IOC", "AST"] },
  { name: "Advent of Discord", codes: ["MFC", "DCR"] },
  { name: "Highlight & Shadow", codes: ["LOD", "TP4", "PGD"] },
  { name: "Time & Illusion", codes: ["SDJ", "TP3", "SDP"] },
  { name: "Forbidden Steel", codes: ["PSV", "TP2", "LON"] },
  { name: "Shonen Jump", codes: ["JMPV1", "JMPV2"] },
  { name: "Video Games", codes: ["SDD", "DOR", "EDS", "FMR", "DDS"] },
  { name: "Collectible Tins", codes: ["BPTV1", "BPTV2", "CT1"] },
  { name: "Mechanical Dominion", codes: ["MRD", "TP1", "SRL"] },
  { name: "Rivals Clash", codes: ["SDY", "SDK", "SYE", "SKE"] },
  { name: "Genesis", codes: ["LOB", "MP1"] },
];

export const getExpansionPacks = (name: string) => {
  const expansion = ALL_EXPANSIONS.find((e) => e.name === name);
  if (!expansion) {
    throw Error(`expansion not found: ${name}`);
  }
  return expansion.codes.map(findPackByCode);
};
