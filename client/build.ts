await Bun.build({
    entrypoints: ["./src/main.html", "./include/favicon.ico"],
    outdir: "./build",
})
