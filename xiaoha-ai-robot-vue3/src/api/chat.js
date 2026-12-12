import axios from "@/axios";

// 新建对话（dyx新增 networkSearch 联网搜索开关）
export function newChat(message, networkSearch = false) {
    return axios.post("/chat/new", {message, networkSearch})
}

// 查询历史消息分页列表
export function findChatMessagePageList(current, size, chatId) {
    return axios.post("/chat/message/list", {current, size, chatId})
}

// 查询历史对话列表
export function findHistoryChatPageList(current, size) {
    return axios.post("/chat/list", {current, size})
}

// 删除对话
export function deleteChat(uuid) {
    return axios.post("/chat/delete", {uuid})
}

// 重命名对话
export function renameChat(id, summary) {
    return axios.post("/chat/summary/rename", {id, summary})
}

// 置顶/取消置顶对话（dyx新增）
export function pinChat(chatId, pinned) {
    return axios.post("/chat/pin", {chatId, pinned})
}