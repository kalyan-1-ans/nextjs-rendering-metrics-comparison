-- Seed the three demo accounts with independently salted scrypt hashes.
-- Password for each account: password123
-- Preserve existing accounts, including their passwords and profile details.
INSERT INTO "User" ("id", "name", "email", "passwordHash", "createdAt", "updatedAt")
VALUES
    ('f334a928-63f2-4411-b795-82e1d650c47f', 'Alice Demo', 'alice@example.com', 'scrypt$423639f2466c50a9c4e76af9c0c079fb$d135838a5a0f1196e85b58f03037126008a65db1b14bda71a0b293989b90526b8a702df30a8587db9d1eec3074c6bfe04463282144a74e083275ba13198504ce', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('c1eee0ac-a3a0-4191-8d6d-d959469d33f1', 'Bob Demo', 'bob@example.com', 'scrypt$0c2d02b68db85fc17785a940c7006ed3$273dafe99bd9d55e54e6918efd28e3c95e6f44d1489b9c4266960db36d3525ee8cfa7480a636810bb8e260f205985b833f9aa4f6037f907c522a2206ed50d496', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('2efb5233-8f9e-4c40-bcd5-634f4a61b782', 'Charlie Demo', 'charlie@example.com', 'scrypt$fbdaec3f20bed767493f4b15f67061e4$96eb54aa9d7bc94720139cb73f40985cf565cccc91be6b359eaf61e0ef4272ae039d6376512af8f231d8a89b249847cac27cdbe074668764869d184ead33104e', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("email") DO NOTHING;
