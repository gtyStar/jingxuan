// 1. 导入 express
const express = require('express')
// 2. 创建 web 服务器实例
const app = express()

// 3. 调用 app.listen(端口号, 启动成功的回调函数) 方法，启动服务器
app.listen(80, () => {
    console.log('Express 服务运行在 http://127.0.0.1')
})
// 监听 GET、POST 请求-----------------------------------------------------------------------------------------------------------
// 通过 app.get() 方法监听客户端的 GET 请求，并向客户端响应具体的内容
// 参数1：客户端请求的 URL 地址
// 参数2：当客户端请求该 URL 地址时，要调用的处理函数
//        req：请求对象，包含了与客户端相关的数据和属性
//        res：响应对象，包含了与服务器相关的数据和属性
app.get('/user', (req, res) => {
    // req.query, req.params 都默认是一个空对象
    // 客户端使用 ?name=zs&age=20 这种查询字符串形式，发送到服务器的参数，可以通过 req.query 对象访问到
    // 例如：req.query.name、req.query.age、req.params.id
    // 向客户端响应一个 JSON 对象
    const user = {
        name: 'zs',
        age: 20, gender: '男',
        "你请求的地址": req.url,
        "你请求的方法": req.method,
        "你请求的参数": req.query,
    }
    res.send(user)
})

app.get('/:id', (req, res) => {
    // req.params 也是一个空对象
    // 客户端使用 :id 等形式的动态参数，发送到服务器，可以通过 req.params 对象访问到
    // 例如：req.params.id
    res.send(req.params)
})

// 5. 通过 app.post() 方法监听客户端的 POST 请求，并向客户端响应具体的内容
// 参数1：客户端请求的 URL 地址
// 参数2：当客户端请求该 URL 地址时，要调用的处理函数
//        req：请求对象，包含了与客户端相关的数据和属性
//        res：响应对象，包含了与服务器相关的数据和属性
app.post('/user', (req, res) => {
    // 向客户端响应一个文本字符串
    res.send('请求成功')
})


