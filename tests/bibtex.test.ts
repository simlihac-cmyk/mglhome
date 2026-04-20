import { describe, expect, it } from "vitest";

import { formatCitation, parseAuthors, parseBibTeX } from "@/lib/bibtex";

describe("parseBibTeX", () => {
  it("parses entries and preserves nested braces", () => {
    const source = `
      @article{sample2024,
        author = {Doe, Jane and Smith, John},
        title = {{RNA}-mediated control of {Salmonella} stress adaptation},
        journal = {Journal of Placeholder Biology},
        year = {2024},
        doi = {10.1000/example}
      }
    `;

    const entries = parseBibTeX(source);

    expect(entries).toHaveLength(1);
    expect(entries[0]?.key).toBe("sample2024");
    expect(entries[0]?.fields.title).toBe("RNA-mediated control of Salmonella stress adaptation");
    expect(entries[0]?.fields.doi).toBe("10.1000/example");
  });
});

describe("parseAuthors", () => {
  it("normalizes comma-separated author names", () => {
    expect(parseAuthors("Doe, Jane and Smith, John")).toEqual(["Jane Doe", "John Smith"]);
  });
});

describe("formatCitation", () => {
  it("formats a compact citation string", () => {
    const citation = formatCitation({
      authors: ["Jane Doe", "John Smith"],
      year: 2024,
      title: "RNA-mediated control of stress adaptation",
      journal: "Journal of Placeholder Biology",
      volume: "12",
      issue: "3",
      pages: "101-112",
      doi: "10.1000/example",
    });

    expect(citation).toContain("Jane Doe and John Smith");
    expect(citation).toContain("(2024).");
    expect(citation).toContain("Journal of Placeholder Biology");
    expect(citation).toContain("https://doi.org/10.1000/example");
  });
});
