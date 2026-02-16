module.exports = {
    apps: [
        {
            name: "retinacare",
            script: "bun",
            args: "start",
            cwd: "/root/retinacare",
            env: {
                NODE_ENV: "production",
            }
        }
    ]
}