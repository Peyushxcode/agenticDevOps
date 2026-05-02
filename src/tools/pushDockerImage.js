const { execSync } = require("child_process");
const axios = require("axios");

async function pushDockerImage(context) {
    const { imageTag } = context;

    console.log("🔐 Logging into Docker Hub...");

    execSync(
        `docker login -u ${process.env.DOCKERHUB_USERNAME} -p ${process.env.DOCKERHUB_PASSWORD}`,
        { stdio: "inherit" }
    );

    console.log("📤 Pushing image...");

    execSync(`docker push ${imageTag}`, {
        stdio: "inherit"
    });

    console.log("✅ Image pushed");

    if (process.env.RENDER_DEPLOY_HOOK) {
        try {
            console.log("🚀 Triggering Render deploy...");

            await axios.post(process.env.RENDER_DEPLOY_HOOK);

            console.log("✅ Render redeploy triggered");
        } catch (err) {
            console.error("❌ Failed to trigger Render deploy");
            console.error(err.message);
        }
    }
    return {};
}

module.exports = pushDockerImage;