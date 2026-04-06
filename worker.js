self.onmessage = function (e) {
    const data = e.data;

    // ===== TEXT ANALYSIS =====
    if (data.type === "analyze") {
        const text = data.text || "";

        const charsWithSpaces = text.length;
        const charsWithoutSpaces = text.replace(/\s/g, "").length;

        const wordsArray = text
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, "")
            .split(/\s+/)
            .filter(Boolean);

        const words = wordsArray.length;

        const sentences = text
            .split(/[.!?]+/)
            .filter(s => s.trim()).length;

        const freq = {};
        let mostCommonWord = "—";
        let max = 0;

        for (const w of wordsArray) {
            freq[w] = (freq[w] || 0) + 1;
            if (freq[w] > max) {
                max = freq[w];
                mostCommonWord = w;
            }
        }

        const totalLen = wordsArray.reduce((s, w) => s + w.length, 0);
        const avgWordLength = words ? (totalLen / words).toFixed(2) : 0;

        self.postMessage({
            type: "analyze",
            charsWithSpaces,
            charsWithoutSpaces,
            words,
            sentences,
            mostCommonWord,
            avgWordLength
        });
    }

    // ===== HEAVY CALC =====
    if (data.type === "calc") {
        let sum = 0;
        for (let i = 0; i <= data.count; i++) {
            sum += i;
        }
        self.postMessage({ type: "calc", result: sum });
    }
};
