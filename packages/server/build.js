require("esbuild")
    .build({
        entryPoints: ["src/entrypoint.ts"],
        bundle: true,
        minify: true,
        platform: "node",
        target: "node14",
        outfile: "index.js",
        external: ["@grpc/proto-loader", "@grpc/grpc-js"],
    })
    .catch(() => process.exit(1));
