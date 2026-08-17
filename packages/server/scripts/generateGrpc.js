const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const protoDir = path.resolve(__dirname, "../../../_protobuf");
const outDir = path.resolve(__dirname, "../src/repository/grpcClient/generated");

const protoFiles = fs.readdirSync(protoDir).filter((file) => file.endsWith(".proto"));

if (protoFiles.length === 0) {
    console.log("No .proto files found.");
    process.exit(0);
}

for (const file of protoFiles) {
    console.log(`Generating ${file}...`);

    const protoPath = path.join(protoDir, file);

    const result = spawnSync("npx", ["proto-loader-gen-types", "--grpcLib=@grpc/grpc-js", "--keepCase", "--outDir", outDir, protoPath], {
        stdio: "inherit",
        shell: true,
    });

    if (result.status !== 0) {
        process.exit(result.status);
    }
}

console.log("Done.");
