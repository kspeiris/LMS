import { app } from "./app.js";
import { connectDb } from "./db.js";
import { User } from "./models/User.js";
import { hashPassword } from "./utils/passwords.js";

const port = process.env.PORT || 4000;

async function seedAdmin() {
  const count = await User.estimatedDocumentCount();
  if (count > 0) return;
  const email = process.env.SEED_ADMIN_EMAIL || "admin@corp.local";
  const password = process.env.SEED_ADMIN_PASSWORD || "Admin123!";
  const passwordHash = await hashPassword(password);
  await User.create({
    email,
    name: "System Admin",
    role: "admin",
    status: "active",
    passwordHash,
  });
  console.log(`Seeded admin user -> email: ${email}  password: ${password}`);
}

connectDb()
  .then(seedAdmin)
  .then(() => {
    app.listen(port, () => {
      console.log(`LMS API listening on http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
