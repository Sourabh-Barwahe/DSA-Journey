var longestConsecutive = function (nums) {
    let set = new Set(nums);
    let maxLength = 0;

    for (let num of set) {
        if (!set.has(num - 1)) {
            let currentNum = num;
            let count = 1;

            while (set.has(currentNum + 1)) {
                currentNum++;
                count++;
            }

            maxLength = Math.max(count, maxLength);
        }
    }
    return maxLength;
};