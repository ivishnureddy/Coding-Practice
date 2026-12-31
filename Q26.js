function convert(s, numRows) {
    if (numRows === 1 || numRows >= s.length) {
        return s;
    }

    let rows = Array.from({ length: numRows }, () => "");

    let currentRow = 0;
    let direction = -1;

    for (let char of s) {
        rows[currentRow] += char;

        if (currentRow === 0 || currentRow === numRows - 1) {
            direction *= -1;
        }

        currentRow += direction;
    }

    return rows.join("");
}

let str = "PAYPALISHIRING";
let numRows = 3;

console.log(convert(str, numRows));



//zigzag converstion
