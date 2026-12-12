import axios from "axios";

// 创建 Axios 实例
const instance = axios.create({
    baseURL: "/api", // 你的 API 基础 URL
    timeout: 15000, // 同事C：AI回复较慢，调整超时时间为 15 秒
    headers: {
        "Content-Type": "application/json"
    }
})

// 请求拦截器（同事C新增）
instance.interceptors.request.use((config) => {
    console.log("发起请求:", config.url)
    return config
})

// 暴露出去
export default instance;
