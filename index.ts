import * as path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

import { WebClient } from "@slack/web-api";
import * as fs from "fs";
import * as os from "os";
import { createProfilePicture } from "./create_profile_picture";

const token = process.env.SLACK_TOKEN;
if (!token) {
  console.error("Error: SLACK_TOKEN environment variable is required");
  process.exit(1);
}

async function main() {
  const tmpPath = path.join(os.tmpdir(), `slack-profile-${Date.now()}.png`);

  console.log("Generating profile picture...");
  await createProfilePicture(tmpPath);

  const client = new WebClient(token);
  const image = fs.createReadStream(tmpPath);

  console.log("Uploading profile photo...");
  const result = await client.users.setPhoto({ image });

  fs.unlinkSync(tmpPath);

  if (result.ok) {
    console.log("Profile photo updated successfully!");
  } else {
    console.error("Failed to update profile photo:", result.error);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
