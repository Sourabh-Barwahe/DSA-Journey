var removeDuplicates = function (nums) {
    let i = 0;
    let j = 1;

    while (j < nums.length) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j];
        }
        j++;
    }
    return i + 1;
};