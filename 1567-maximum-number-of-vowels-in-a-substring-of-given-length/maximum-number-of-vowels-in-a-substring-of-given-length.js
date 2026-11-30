var maxVowels = function (s, k) {
    let left = 0;
    let right = 0;
    let count = 0;
    let maxVowels = 0;

    while (right < s.length) {
        if (
            s[right] === "a" ||
            s[right] === "e" ||
            s[right] === "i" ||
            s[right] === "o" ||
            s[right] === "u"
        ) {
            count++;
        }

        if (right - left + 1 > k) {
            if (
                s[left] === "a" ||
                s[left] === "e" ||
                s[left] === "i" ||
                s[left] === "o" ||
                s[left] === "u"
            ) {
                count--;
            }

            left++;
        }

        if (right - left + 1 === k) {
            maxVowels = Math.max(maxVowels, count);
        }
        right++;
    }
    return maxVowels;
};