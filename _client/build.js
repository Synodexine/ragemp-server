require("esbuild")
    .build({
        entryPoints: ["src/index.ts"],
        bundle: true,
        minify: true,
        platform: "browser",
        target: "es2015",
        outfile: "../client_packages/index.js",
        sourcemap: true,
        format: "cjs",
    })
    .catch(() => process.exit(1));
