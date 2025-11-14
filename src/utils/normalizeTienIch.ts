// ✅ Decode Unicode
export function decodeUnicode(str: string) {
  try {
    return JSON.parse(`"${str}"`);
  } catch {
    return str;
  }
}

// ✅ Chuẩn hoá ap_dung_cho về array string
export function normalizeTienIch(input?: string | null): string[] {
  if (!input) return [];

  try {
    // Trường hợp là JSON đúng
    let parsed = JSON.parse(input);

    if (Array.isArray(parsed)) {
      return parsed.map((v) => decodeUnicode(v));
    }
  } catch {
    // Không phải JSON → cố cleanup
    let cleaned = input
      .replace(/^\[/, "")
      .replace(/\]$/, "")
      .split(",")
      .map((v) => v.trim().replace(/^"|"$/g, ""));

    return cleaned.map((v) => decodeUnicode(v));
  }

  return [];
}
