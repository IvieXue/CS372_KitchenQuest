const fs = require('fs');

// Read the file and split it into lines
fs.readFile('test.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("Error reading the file:", err);
        return;
    }

    const lines = data.split('\n');  // Split into lines
    const seenLines = new Set();  // To track unique lines
    const duplicateLines = [];    // To store duplicates
    const uniqueLines = [];       // To store the final unique lines

    // Check for duplicates
    lines.forEach(line => {
        if (seenLines.has(line)) {
            duplicateLines.push(line);  // If line is a duplicate, add to duplicates
        } else {
            seenLines.add(line);        // If it's unique, add to the set
            uniqueLines.push(line);     // Add to final list of unique lines
        }
    });

    // Number of duplicates and removed lines
    const numDuplicates = duplicateLines.length;
    const numLinesRemoved = numDuplicates;

    // Write the unique lines back to the file
    fs.writeFile('test2.txt', uniqueLines.join('\n'), (err) => {
        if (err) {
            console.log("Error writing to the file:", err);
        } else {
            console.log("Duplicates removed and file updated successfully.");
            console.log(`Number of duplicates: ${numDuplicates}`);
            console.log(`Number of lines removed: ${numLinesRemoved}`);
        }
    });
});
