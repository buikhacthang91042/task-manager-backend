import { PrismaClient } from "@prisma/client";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
const prisma = new PrismaClient();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
async function deleteAllData(orderedFilenames) {
    const modelNames = orderedFilenames.map((fileName) => {
        const modelName = path.basename(fileName, path.extname(fileName));
        return modelName.charAt(0).toUpperCase() + modelName.slice(1);
    });
    for (const modelName of modelNames) {
        const model = prisma[modelName];
        await model.deleteMany({});
        console.log(`Cleared data from ${modelName}`);
    }
}
async function main() {
    const dataDirectory = path.join(__dirname, "seedData");
    const orderedFilenames = [
        "team.json",
        "project.json",
        "projectTeam.json",
        "user.json",
        "task.json",
        "attachment.json",
        "comment.json",
        "taskAssignment.json",
    ];
    await deleteAllData(orderedFilenames);
    for (const fileName of orderedFilenames) {
        const filePath = path.join(dataDirectory, fileName);
        const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        const modelName = path.basename(fileName, path.extname(fileName));
        const model = prisma[modelName];
        for (const data of jsonData) {
            await model.create({ data });
        }
        console.log(`Seeded ${modelName} with data from ${fileName}`);
    }
}
main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect);
//# sourceMappingURL=seed.js.map