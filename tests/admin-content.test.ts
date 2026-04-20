import { describe, expect, it } from "vitest";

import {
  AdminPublicationValidationError,
  inspectPublicationSources,
  parseMultilineList,
  sanitizeSlug,
  toAssetPath,
} from "@/lib/admin-content";

describe("admin content helpers", () => {
  it("sanitizes slugs into lowercase hyphenated ids", () => {
    expect(sanitizeSlug("  New Member 2026 ")).toBe("new-member-2026");
    expect(sanitizeSlug("RNA / Salmonella")).toBe("rna-salmonella");
  });

  it("parses multiline link fields into trimmed arrays", () => {
    expect(parseMultilineList("https://example.com\n\n https://korea.ac.kr ")).toEqual([
      "https://example.com",
      "https://korea.ac.kr",
    ]);
  });

  it("normalizes local asset paths with a fallback", () => {
    expect(toAssetPath("uploads/members/photo.jpg", "/placeholders/member-placeholder.svg")).toBe(
      "/uploads/members/photo.jpg",
    );
    expect(toAssetPath("", "/placeholders/member-placeholder.svg")).toBe("/placeholders/member-placeholder.svg");
  });

  it("inspects publication sources and derives admin preview data", () => {
    const bibtexSource = `
      @article{kim2024-rna,
        author = {Kim, Mina},
        title = {RNA control in Salmonella},
        journal = {Journal of Example Biology},
        year = {2024}
      }

      @article{lee2022-review,
        author = {Lee, Eun-Jin},
        title = {Pathogenesis review},
        journal = {Example Reviews},
        year = {2022}
      }
    `;

    const featuredSource = JSON.stringify(
      {
        featuredKeys: ["kim2024-rna"],
        overrides: {
          "kim2024-rna": {
            topics: ["rna-mediated-regulation"],
            featured: true,
          },
        },
      },
      null,
      2,
    );

    const result = inspectPublicationSources(bibtexSource, featuredSource);

    expect(result.data.count).toBe(2);
    expect(result.data.featuredCount).toBe(1);
    expect(result.data.latestYear).toBe(2024);
    expect(result.data.topicCount).toBe(1);
    expect(result.data.summaries[0]?.key).toBe("kim2024-rna");
    expect(result.data.editorItems[0]?.topics).toEqual(["rna-mediated-regulation"]);
    expect(result.data.editorItems[0]?.featured).toBe(true);
  });

  it("rejects featured metadata that points to a missing BibTeX key", () => {
    const bibtexSource = `
      @article{kim2024-rna,
        author = {Kim, Mina},
        title = {RNA control in Salmonella},
        journal = {Journal of Example Biology},
        year = {2024}
      }
    `;

    const featuredSource = JSON.stringify({
      featuredKeys: ["missing-key"],
      overrides: {},
    });

    expect(() => inspectPublicationSources(bibtexSource, featuredSource)).toThrowError(AdminPublicationValidationError);
    expect(() => inspectPublicationSources(bibtexSource, featuredSource)).toThrowError(/missing BibTeX key/i);
  });
});
