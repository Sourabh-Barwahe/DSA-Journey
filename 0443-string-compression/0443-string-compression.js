var compress = function (chars) {
    let i = 0;
    let write = 0;

    while (i < chars.length) {
        let currentChar = chars[i];
        let count = 0;

        while (i < chars.length && chars[i] === currentChar) {
            count++;
            i++;
        }
        chars[write] = currentChar;
        write++;

        if (count > 1) {
            let countString = String(count);

            for (let digit of countString) {
                chars[write] = digit;
                write++;
            }
        }
    }
    return write;
};