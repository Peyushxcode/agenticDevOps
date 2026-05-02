async function runAgent(goal, { planner, executor }) {
  console.log("🚀 Agent started:", goal);

  const plan = await planner(goal);
  console.log("📋 Plan:", plan);

  const context = {
    repoUrl: "https://github.com/Peyushxcode/testing_react_with_typescript.git"
  };

  for (const step of plan) {
    try {
      const result = await executor(step, context);

      // 🔥 Merge results safely
      if (result && typeof result === "object") {
        Object.assign(context, result);
      }

      // 🔥 EXTRA: log context evolution (VERY USEFUL)
      console.log("🧠 Context after step:", step.step);
      console.log(context);

    } catch (err) {
      console.error("❌ Step failed:", step.step);
      console.error(err.message);
      throw err;
    }
  }

  console.log("🚀 Run command:");
    console.log(`docker run -p 3000:${context.containerPort} <image>`);
  return { status: "success" };
}

module.exports = runAgent;