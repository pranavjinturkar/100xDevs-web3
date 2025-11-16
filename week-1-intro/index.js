const crypto = require("crypto");

function findHashWithPrefix(prefix) {
  let input = 0;
  let hash;

  while (true) {
    let inputStr =
      `harkirat => Raman | Rs 100
Ram => Ankit | Rs 10` + input.toString();
    hash = crypto.createHash("sha256").update(inputStr).digest("hex");

    if (hash.startsWith(prefix)) {
      console.log(input);
      return { inputStr, hash };
    }
    input++;
  }
}

const ans = findHashWithPrefix("000");
console.log("hash: ", ans.hash, ", input: ", ans.inputStr);

const input = "pranavJ";
const hash = crypto.createHash("sha256").update(input).digest("hex");

console.log(hash);
