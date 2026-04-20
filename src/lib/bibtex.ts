export type BibTexEntry = {
  type: string;
  key: string;
  raw: string;
  fields: Record<string, string>;
};

export type PublicationEntry = {
  key: string;
  type: string;
  rawBibtex: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  pmid?: string;
  note?: string;
  topics: string[];
  featured: boolean;
  figure?: string;
  placeholder: boolean;
};

function collapseWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function stripWrapping(value: string) {
  let result = value.trim();

  while (
    (result.startsWith("{") && result.endsWith("}")) ||
    (result.startsWith('"') && result.endsWith('"'))
  ) {
    result = result.slice(1, -1).trim();
  }

  return collapseWhitespace(result.replace(/[{}]/g, "").replace(/\\&/g, "&").replace(/\\_/g, "_"));
}

function readBalancedValue(input: string, startIndex: number) {
  const opener = input[startIndex];

  if (opener === "{") {
    let depth = 0;

    for (let index = startIndex; index < input.length; index += 1) {
      if (input[index] === "{") depth += 1;
      if (input[index] === "}") depth -= 1;
      if (depth === 0) {
        return {
          value: input.slice(startIndex, index + 1),
          nextIndex: index + 1,
        };
      }
    }
  }

  if (opener === '"') {
    for (let index = startIndex + 1; index < input.length; index += 1) {
      if (input[index] === '"' && input[index - 1] !== "\\") {
        return {
          value: input.slice(startIndex, index + 1),
          nextIndex: index + 1,
        };
      }
    }
  }

  let index = startIndex;
  while (index < input.length && input[index] !== ",") index += 1;

  return {
    value: input.slice(startIndex, index),
    nextIndex: index,
  };
}

function parseFields(block: string) {
  const fields: Record<string, string> = {};
  let index = 0;

  while (index < block.length) {
    while (index < block.length && /[\s,]/.test(block[index] ?? "")) index += 1;
    if (index >= block.length) break;

    let nameEnd = index;
    while (nameEnd < block.length && block[nameEnd] !== "=") nameEnd += 1;
    if (nameEnd >= block.length) break;

    const name = block.slice(index, nameEnd).trim().toLowerCase();
    index = nameEnd + 1;

    while (index < block.length && /\s/.test(block[index] ?? "")) index += 1;

    const { value, nextIndex } = readBalancedValue(block, index);
    fields[name] = stripWrapping(value);
    index = nextIndex;

    while (index < block.length && block[index] !== ",") index += 1;
    if (block[index] === ",") index += 1;
  }

  return fields;
}

export function parseBibTeX(input: string): BibTexEntry[] {
  const entries: BibTexEntry[] = [];
  let index = 0;

  while (index < input.length) {
    const atIndex = input.indexOf("@", index);
    if (atIndex === -1) break;

    let typeEnd = atIndex + 1;
    while (typeEnd < input.length && !["{", "("].includes(input[typeEnd] ?? "")) typeEnd += 1;
    if (typeEnd >= input.length) break;

    const type = input.slice(atIndex + 1, typeEnd).trim().toLowerCase();
    const open = input[typeEnd]!;
    const close = open === "{" ? "}" : ")";

    const bodyStart = typeEnd + 1;
    let depth = 1;
    let cursor = bodyStart;

    while (cursor < input.length && depth > 0) {
      if (input[cursor] === open) depth += 1;
      if (input[cursor] === close) depth -= 1;
      cursor += 1;
    }

    const raw = input.slice(atIndex, cursor);
    const body = input.slice(bodyStart, cursor - 1);

    let splitIndex = 0;
    let braceDepth = 0;
    let quoteOpen = false;

    while (splitIndex < body.length) {
      const char = body[splitIndex]!;
      if (char === '"' && body[splitIndex - 1] !== "\\") quoteOpen = !quoteOpen;
      if (!quoteOpen) {
        if (char === "{") braceDepth += 1;
        if (char === "}") braceDepth -= 1;
        if (char === "," && braceDepth === 0) break;
      }
      splitIndex += 1;
    }

    entries.push({
      type,
      key: body.slice(0, splitIndex).trim(),
      raw,
      fields: parseFields(body.slice(splitIndex + 1)),
    });

    index = cursor;
  }

  return entries;
}

export function parseAuthors(value?: string) {
  if (!value) return [];

  return value
    .split(/\s+and\s+/i)
    .map((author) => author.trim())
    .filter(Boolean)
    .map((author) => {
      if (author.includes(",")) {
        const [family, given] = author.split(",").map((part) => part.trim());
        return `${given} ${family}`.trim();
      }
      return author;
    });
}

export function formatAuthorList(authors: string[]) {
  if (authors.length === 0) return "";
  if (authors.length === 1) return authors[0]!;
  if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;

  return `${authors.slice(0, -1).join(", ")}, and ${authors.at(-1)}`;
}

export function formatCitation(entry: Pick<
  PublicationEntry,
  "authors" | "year" | "title" | "journal" | "volume" | "issue" | "pages" | "doi"
>) {
  const pieces: string[] = [];
  const authors = formatAuthorList(entry.authors);
  if (authors) pieces.push(authors);
  if (entry.year) pieces.push(`(${entry.year}).`);
  if (entry.title) pieces.push(`${entry.title}.`);
  if (entry.journal) pieces.push(entry.journal);

  const journalDetail = [entry.volume, entry.issue ? `(${entry.issue})` : "", entry.pages].filter(Boolean).join(" ");
  if (journalDetail) pieces.push(journalDetail);
  if (entry.doi) pieces.push(`https://doi.org/${entry.doi}`);

  return collapseWhitespace(pieces.join(" "));
}
