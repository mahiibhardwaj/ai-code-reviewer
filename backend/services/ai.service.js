const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function reviewCode(code, language = "javascript") {
  const prompt = `
You are a Senior Software Engineer and Expert Code Reviewer.

Review the following ${language} code.

IMPORTANT SCORING RULES:
- 90-100 = Excellent code
- 75-89 = Good code with minor improvements
- 60-74 = Average code
- 40-59 = Needs improvement
- Below 40 = Serious issues or broken code

Do NOT give extremely low scores to simple working code.

Return ONLY markdown in the following format:

# Overall Score
Score: X/100

# Bugs
List any bugs or issues.

# Improvements
Suggest improvements.

# Time Complexity
Analyze the time complexity.

# Space Complexity
Analyze the space complexity.

# Security Issues
Mention security concerns if any.

# Optimized Code
Provide an improved version of the code.

Code:
${code}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

module.exports = reviewCode;