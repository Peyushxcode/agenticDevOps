const { execSync } = require("child_process");

async function safeGitPush(context) {
  const { repoPath } = context;

  const branch = "devops-agent-deploy";

  console.log("🔐 Pushing changes to GitHub...");

  execSync(`git checkout -b ${branch}`, { cwd: repoPath });
  execSync(`git add .`, { cwd: repoPath });
  execSync(`git commit -m "Add Dockerfile + render config"`, {
    cwd: repoPath
  });
  execSync(`git push origin ${branch}`, {
    cwd: repoPath,
    stdio: "inherit"
  });

  console.log("✅ Code pushed to new branch");

  return {};
}

module.exports = safeGitPush;