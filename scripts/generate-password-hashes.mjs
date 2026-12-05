import bcrypt from "bcryptjs";

// THIS SCRIPT CAN BE REMOVED.
// IT WORKED ONLY TO GENERATE THE SAMPLE PASSWORDS FOR THE USERS.
// THE PASSWORD IS 'Study1234!'

const users = [
  { id: "usr_01a9b8c7", email: "alex.rivera@university.edu" },
  { id: "usr_02d6e5f4", email: "maya.lin@university.edu" },
  { id: "usr_03g3h2i1", email: "jordan.patel@university.edu" },
  { id: "usr_04j0k9l8", email: "sam.oconnor@university.edu" },
];

async function generateHashes() {
  for (const user of users) {
    const hash = await bcrypt.hash("Study1234!", 12);

    console.log(
      `UPDATE public.users SET password_hash = '${hash}' WHERE id = '${user.id}' AND password_hash IS NULL;`,
    );
  }
}

generateHashes().catch(console.error);
