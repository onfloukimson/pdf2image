const fs = require("fs/promises");
const { pdf } = require("pdf-to-img");

const args = process.argv.slice(2);
const pdfPath = args[0];
const filename = pdfPath.split("/").pop().split(".").shift();

if (!pdfPath) {
  console.error("Please provide a PDF file path");
  process.exit(1);
}

async function main() {
  const document = await pdf(await fs.readFile(pdfPath));
  let counter = 1;
  for await (const image of document) {
    await fs.writeFile(`${filename}-${counter}.png`, image);
    counter++;
  }
}

main();
