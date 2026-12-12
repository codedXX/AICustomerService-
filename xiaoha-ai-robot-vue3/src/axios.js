import axios from "axios";

// 创建 Axios 实例
const instance = axios.create({
    baseURL: "/api", // 你的 API 基础 URL
    timeout: 10000, // dyx：调整超时时间为 10 秒
    withCredentials: true // 允许跨域携带 Cookie
})

// 响应拦截器（dyx新增）
instance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("请求失败:", error)
        return Promise.reject(error)
    }
)

// 暴露出去
export default instance;
