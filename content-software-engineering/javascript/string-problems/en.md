---
description: JavaScript notes on String Problems: Reverse a String, Palindrome Check, Character Frequency, Anagram Check.
updated: 2026-11-24
layout: concepts
---

### Reverse a String {#reverse-a-string}

**Split the string into characters, reverse the array and join it back (`[...str].reverse().join("")`), or loop from the last character to the first and build a new string; strings are immutable, so a new string is always created.**

```js tab
const reverse = (s) => [...s].reverse().join(""); // spread handles emoji correctly
function reverseLoop(s) {
  let out = "";
  for (let i = s.length - 1; i >= 0; i--) out += s[i];
  return out;
}
console.log(reverse("hello"), reverseLoop("JavaScript"), reverse("hi😀"));
```

```text tab=Output
olleh tpircSavaJ 😀ih
```

**Complexity:** O(n) time and O(n) space. **Edge case:** `str.split("")` splits by UTF-16 code units and breaks emoji such as 😀 (two code units); the spread syntax `[...str]` splits by Unicode code points, so it keeps them whole.

### Palindrome Check {#palindrome-check}

**Normalise the string (lower-case it and remove everything that is not a letter or digit), then compare characters from both ends with two pointers moving towards the middle; if any pair differs it is not a palindrome.**

```js tab
function isPalindrome(str) {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, ""); // ignore case, spaces, punctuation
  let left = 0,
    right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}
console.log(
  isPalindrome("Madam"),
  isPalindrome("A man, a plan, a canal: Panama"),
  isPalindrome("hello"),
);
```

```text tab=Output
true true false
```

**Complexity:** O(n) time, O(n) space for the cleaned string (O(1) extra for the comparison). The one-line version `s === [...s].reverse().join("")` is also O(n) but builds a second string.

### Character Frequency {#character-frequency}

**Loop over the string once and count each character in an object or a `Map`, increasing the count for a character each time it appears.**

```js tab
function charFrequency(str) {
  const freq = {};
  for (const ch of str) freq[ch] = (freq[ch] ?? 0) + 1;
  return freq;
}
console.log(charFrequency("banana"));
const mostFrequent = (str) =>
  Object.entries(charFrequency(str)).sort((a, b) => b[1] - a[1])[0];
console.log(mostFrequent("javascript"));
```

```text tab=Output
{ b: 1, a: 3, n: 2 }
[ 'a', 2 ]
```

**Complexity:** O(n) time, O(k) space where k is the number of distinct characters. The same "count with a map" pattern solves many problems: the most frequent element, duplicates, anagrams and the first non-repeating character.

### Anagram Check {#anagram-check}

**Two strings are anagrams when they contain the same letters the same number of times; normalise both, compare their lengths, then count the letters of the first and decrease the counts with the second — any missing letter means they are not anagrams.**

```js tab
function isAnagram(a, b) {
  const clean = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
  a = clean(a);
  b = clean(b);
  if (a.length !== b.length) return false;
  const count = {};
  for (const ch of a) count[ch] = (count[ch] ?? 0) + 1;
  for (const ch of b) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}
console.log(
  isAnagram("listen", "silent"),
  isAnagram("Dormitory", "dirty room"),
  isAnagram("Deepak", "Aman"),
);
```

```text tab=Output
true true false
```

**Complexity:** O(n) time. The shorter solution — sort both strings and compare — is O(n log n).

## Interview Questions {#interview-questions}

#### How do you reverse a string?

**Split the string into characters, reverse the array and join it back (`[...str].reverse().join("")`), or loop from the last character to the first and build a new string; strings are immutable, so a new string is always created.**

Explained above: [Reverse a String](#reverse-a-string)

#### How do you check whether a string is a palindrome?

**Normalise the string (lower-case it and remove everything that is not a letter or digit), then compare characters from both ends with two pointers moving towards the middle; if any pair differs it is not a palindrome.**

Explained above: [Palindrome Check](#palindrome-check)

#### How do you find the frequency of each character?

**Loop over the string once and count each character in an object or a `Map`, increasing the count for a character each time it appears.**

Explained above: [Character Frequency](#character-frequency)

#### How do you check whether two strings are anagrams?

**Two strings are anagrams when they contain the same letters the same number of times; normalise both, compare their lengths, then count the letters of the first and decrease the counts with the second — any missing letter means they are not anagrams.**

Explained above: [Anagram Check](#anagram-check)

## References {#references}

- [Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) — MDN Web Docs, accessed 2026-11-23
- [JavaScript Interview Questions](https://www.interviewbit.com/javascript-interview-questions/) — InterviewBit (coding problems), accessed 2026-11-23 (read from an archived copy)
- [50 Must-know JavaScript Interview Questions](https://www.greatfrontend.com/blog/50-must-know-javascript-interview-questions-by-ex-interviewers) — GreatFrontEnd, accessed 2026-11-23 (read from an archived copy)
- [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) — GitHub, sudheerj (coding exercises), accessed 2026-11-23
