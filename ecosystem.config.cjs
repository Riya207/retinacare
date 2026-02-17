module.exports = {
    apps: [
        {
            name: "retinacare",
            script: "/root/.bun/bin/bun",
            args: "start",
            cwd: "/root/retinacare",
            env: {
                NODE_ENV: "production",
            }
        }
    ]
}