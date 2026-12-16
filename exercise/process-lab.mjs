console.log("Process ID:", process.pid);
console.log("Working directory:", process.cwd());
console.log("Operating system:", process.platform);
console.log("Node version:", process.version);
console.log(process.env);

process.stdout.write("This is strout\n");
process.stderr.write("This is stderr\n");

process.exitCode = 1;