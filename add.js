const fs = require('fs'); const { exec } = require('child_process');
const USER = "feras456ahmed-dot", REPO = "zad-khutaba", TOKEN = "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";
const URL = "https://" + USER + ":" + TOKEN + "@github.com/" + USER + "/" + REPO + ".git";
const title = process.argv[2], content = process.argv[3];
if (title && content) {
    let data = JSON.parse(fs.readFileSync('data.json', 'utf8'));
    data.push({ title, content }); fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
    exec("git add . && git commit -m 'Update' && git push " + URL + " main", (err) => {
        if (err) console.error(err); else console.log("✨ Done! Site Updated.");
    });
}
