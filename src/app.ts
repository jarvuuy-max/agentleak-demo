const databaseUrl = process.env.DATABASE_URL;
const openAiApiKey = process.env.OPENAI_API_KEY;
if (!databaseUrl || !openAiApiKey) throw new Error("Set DATABASE_URL and OPENAI_API_KEY in local .env");
console.log("Demo app configured (values hidden).");
