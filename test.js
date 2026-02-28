// Run with: node test-generate.js

// 1. HARDCODE A CHAPTER ID HERE
// Go to your database (Supabase) -> "chapters" table -> copy an ID
const CHAPTER_ID = "REPLACE_WITH_ACTUAL_CHAPTER_ID";

console.log("🚀 Testing Generation for Chapter:", CHAPTER_ID);

async function testGeneration() {
  try {
    const response = await fetch("http://localhost:3000/api/chapter/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // If you have auth, you might need a cookie here, but let's try without first
        // or disable session check temporarily in route.ts for testing
      },
      body: JSON.stringify({ chapterId: CHAPTER_ID }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Server Error ${response.status}: ${text}`);
    }

    console.log("✅ Connection Successful! Reading stream...");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      process.stdout.write(decoder.decode(value));
    }

    console.log("\n\n✨ Stream Finished!");
  } catch (error) {
    console.error("\n❌ TEST FAILED:", error.message);
  }
}

testGeneration();
