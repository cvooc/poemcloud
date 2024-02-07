# 脚本说明

本脚本主要用来将 word-data.json 转换为 rust使用的静态类对象, 转换结果为 poem_database.rs 文件.

为方便对比新旧词库, 项目不会直接引用该文件, 请在比对无误后手动将生成的 poem_database.rs 文件覆盖进 ../src 文件夹内.

运行方式
```shell
node .\app.js
```