/**
 * The supported trim modes.
 * - "leading"  : removes spaces from the start of the string
 * - "trailing" : removes spaces from the end of the string
 * - "both"     : removes spaces from both the start and end
 * - "compress" : collapses any run of 2+ consecutive spaces into a single space
 *                (does not touch leading/trailing single spaces)
 * - "full"     : does "both" and "compress" together (trims ends AND
 *                collapses internal runs of spaces)
 */
type TrimType = "leading" | "trailing" | "both" | "compress" | "full";

/**
 * Trims a string based on the given trim type.
 *
 * @param type - The trim mode to apply. See {@link TrimType}.
 * @param s - The string to trim.
 * @returns The trimmed (or compressed) string.
 *
 * @example
 * trim("leading", "   hello world   ");    // "hello world   "
 * trim("trailing", "   hello world   ");   // "   hello world"
 * trim("both", "   hello world   ");       // "hello world"
 * trim("compress", "hello   world  !");    // "hello world !"
 * trim("full", "   hello   world  !   ");  // "hello world !"
 */
function trim(type: TrimType, s: string): string {
  switch (type) {
    case "leading":
      return s.replace(/^ +/, "");
    case "trailing":
      return s.replace(/ +$/, "");
    case "both":
      return s.replace(/^ +| +$/g, "");
    case "compress":
      return s.replace(/ {2,}/g, " ");
    case "full":
      return s.replace(/^ +| +$/g, "").replace(/ {2,}/g, " ");
    default: {
      const exhaustiveCheck: never = type;
      throw new Error(`Unknown trim type: ${exhaustiveCheck}`);
    }
  }
}

// export default trim; // if using ES modules