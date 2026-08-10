<?php

/**
 * Trims a string based on the given trim type.
 *
 * @param string $type One of:
 *   - "leading"  : removes spaces from the start of the string
 *   - "trailing" : removes spaces from the end of the string
 *   - "both"     : removes spaces from both the start and end
 *   - "compress" : collapses any run of 2+ consecutive spaces into a single space
 *                  (does not touch leading/trailing single spaces)
 *   - "full"     : does "both" and "compress" together (trims ends AND
 *                  collapses internal runs of spaces)
 * @param string $s The string to trim.
 * @return string The trimmed (or compressed) string.
 *
 * @throws InvalidArgumentException If $type is not one of the five supported values.
 *
 * @example
 * trim_custom('leading', '   hello world   ');    // 'hello world   '
 * trim_custom('trailing', '   hello world   ');   // '   hello world'
 * trim_custom('both', '   hello world   ');       // 'hello world'
 * trim_custom('compress', 'hello   world  !');    // 'hello world !'
 * trim_custom('full', '   hello   world  !   ');  // 'hello world !'
 */
function trim_custom(string $type, string $s): string
{
    switch ($type) {
        case 'leading':
            return preg_replace('/^ +/', '', $s);
        case 'trailing':
            return preg_replace('/ +$/', '', $s);
        case 'both':
            return preg_replace('/^ +| +$/', '', $s);
        case 'compress':
            return preg_replace('/ {2,}/', ' ', $s);
        case 'full':
            return preg_replace('/ {2,}/', ' ', preg_replace('/^ +| +$/', '', $s));
        default:
            throw new InvalidArgumentException("Unknown trim type: {$type}");
    }
}