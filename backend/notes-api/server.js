const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("==================================================");
  console.log(`🚀 Notes API Server started!`);
  console.log(`   Running on: http://localhost:${PORT}`);
  console.log(`   Auto-initialized SQLite database in background.`);
  console.log("==================================================");
});
