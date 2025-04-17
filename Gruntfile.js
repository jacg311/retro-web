export default function (grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON("package.json"),
        uglify: {

        },
        connect: {
            server: {
                hostname: "*",
                port: 8000,
                base: "./dist",
                livereload: true,
            }
        },
        watch: {
            options: {
                livereload: true
            }
        }
    });

    grunt.registerTasks("default", ['watch']);
    grunt.registerTask('server', [
        'connect:server',
        'watch'
    ]);
};