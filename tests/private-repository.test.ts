import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "..");

interface LockEntry {
  resolved?: string;
}

describe("private-source transition metadata", () => {
  test("keeps source identity separate from anonymous support and legal URLs", () => {
    const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    const pbiviz = JSON.parse(fs.readFileSync(path.join(root, "pbiviz.json"), "utf8"));

    expect(packageJson.private).toBe(true);
    expect(packageJson.repository).toEqual({
      type: "git",
      url: "https://github.com/garrett-hamers/powerbi-cohort-retention.git"
    });
    expect(packageJson.bugs.url).toBe("https://www.atlynco.com/docs/faq");
    expect(packageJson.homepage).toBe("https://www.atlynco.com/docs/faq");
    expect(pbiviz.visual.gitHubUrl).toBe(
      "https://github.com/garrett-hamers/powerbi-cohort-retention"
    );
    expect(pbiviz.visual.supportUrl).toBe("https://www.atlynco.com/docs/faq");
    expect(pbiviz.visual.guid).toBe("atlynCohortRetentionD9F6B5A21F844B6DA0F78C2C4E2E6A11");
    expect(pbiviz.visual.version).toBe("1.0.3.0");
    expect(pbiviz.apiVersion).toBe("5.11.0");
  });

  test("resolves every locked dependency from the public npm registry", () => {
    const packageLock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));
    const entries = Object.entries(packageLock.packages) as Array<[string, LockEntry]>;
    const nonRegistry = entries.flatMap(([name, entry]) => {
      if (
        typeof entry.resolved !== "string" ||
        entry.resolved.startsWith("https://registry.npmjs.org/")
      ) {
        return [];
      }
      return [`${name}: ${entry.resolved}`];
    });

    expect(nonRegistry).toEqual([]);
  });

  test("keeps public endpoints in the owner checklist", () => {
    const checklist = fs.readFileSync(
      path.join(root, "PRIVATE_REPOSITORY_OPERATIONS.md"),
      "utf8"
    );
    for (const url of [
      "https://www.atlynco.com/docs/faq",
      "https://www.atlynco.com/legal/privacy",
      "https://www.atlynco.com/legal/terms"
    ]) {
      expect(checklist).toContain(url);
    }
    expect(checklist).toContain("f33a9dc672f59bed9e21536784c4ef2a93b3afd6");
    expect(checklist).toContain("Partner Center must confirm");
  });
});
