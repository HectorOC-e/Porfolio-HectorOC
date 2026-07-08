import { describe, it, expect } from "vitest";
import { groupSkills, type Skill } from "./queries";

function skill(nombre: string, categoria: string, orden = 0): Skill {
  return {
    id: `${categoria}-${nombre}`,
    nombre,
    categoria,
    logo: null,
    orden,
    created_at: "2026-01-01T00:00:00Z",
  };
}

describe("groupSkills", () => {
  it("groups skills by category preserving first-seen order", () => {
    const groups = groupSkills([
      skill("React", "Frontend"),
      skill("Node.js", "Backend"),
      skill("TypeScript", "Frontend"),
    ]);

    expect(groups.map((g) => g.name)).toEqual(["Frontend", "Backend"]);
    expect(groups[0].items.map((i) => i.name)).toEqual(["React", "TypeScript"]);
    expect(groups[1].items.map((i) => i.name)).toEqual(["Node.js"]);
  });

  it("assigns known category styling and falls back for unknown ones", () => {
    const [frontend, other] = groupSkills([
      skill("React", "Frontend"),
      skill("Weird", "Unknown Cat"),
    ]);

    expect(frontend.color).toBe("#22d3ee");
    expect(other.color).toBe("#22d3ee"); // default fallback
    expect(other.glow).toContain("rgba");
  });

  it("returns an empty array for no skills", () => {
    expect(groupSkills([])).toEqual([]);
  });
});
