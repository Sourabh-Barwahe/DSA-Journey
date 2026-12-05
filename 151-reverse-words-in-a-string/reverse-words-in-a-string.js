var reverseWords = function (s) {
    let ans = "";

    for (let i = 0; i < s.length; i++) {
        let word = "";
        while (i < s.length && s[i] !== " ") {
            word += s[i];
            i++;
        }

        if (word.length > 0) {
            ans = word + " " + ans;
        }
    }
    return ans.trim();
};