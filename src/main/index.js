import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const skillsDir = new URL("../../skills/", import.meta.url);
const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

async function loadSkills() {
  const entries = await readdir(skillsDir, { withFileTypes: true });
  return Promise.all(
    entries.filter((e) => e.isDirectory()).map(async ({ name: id }) => {
      const url = new URL(`${id}/SKILL.md`, skillsDir);
      const source = await readFile(url, "utf8");
      const head = source.match(frontmatter)?.[1] ?? "";
      const lines = head.split(/\r?\n/);
      const start = lines.findIndex((l) => l.startsWith("description:"));
      const rest = start < 0 ? [] : [lines[start].slice("description:".length), ...lines.slice(start + 1)];
      const end = rest.findIndex((l, i) => i > 0 && /^\S/.test(l));
      const description =
        rest.slice(0, end < 0 ? undefined : end).join(" ").replace(/^\s*[>|]-?/, "").replace(/\s+/g, " ").trim() || id;
      const content = source.replace(frontmatter, "").trim();
      if (!content) throw new Error(`AgentKit: skill ${id} is empty`);
      return { id, name: id, description, path: fileURLToPath(url), content, autoinvoke: false };
    }),
  );
}

export default {
  id: "agentkit",
  async setup(context) {
    const skills = await loadSkills();
    const registration = await context.skill.transform((editor) => {
      for (const skill of skills) editor.add(skill);
    });
    return () => registration.dispose();
  },
};
