package com.quanxiaoha.ai.robot.utils;

import org.apache.commons.lang3.StringUtils;

/**
 * @Author: 犬小哈
 * @Date: 2025/8/22 8:30
 * @Version: v1.0.0
 * @Description: 字符串工具类
 **/
public class StringUtil {

    /**
     * 截取用户问题的前面部分文字作为摘要
     *
     * @param message 用户问题
     * @param maxLength 最大截取长度
     * @return 摘要文本，如果原问题长度不足则返回原问题
     */
    public static String truncate(String message, int maxLength) {
        if (StringUtils.isBlank(message)) {
            return "";
        }

        // 将连续换行或空白统一折叠为单个空格
        String trimmed = message.trim().replaceAll("\\s+", " ");

        // 如果文本长度小于等于最大长度，直接返回
        if (trimmed.length() <= maxLength) {
            return trimmed;
        }

        // 截取指定长度
        return trimmed.substring(0, maxLength);
    }

    /**
     * 去除 Markdown 文本中的常见格式符号（如 #、*、`）
     *
     * @param text 原始 Markdown 文本
     * @return 纯文本内容
     */
    public static String cleanMarkdown(String text) {
        if (StringUtils.isBlank(text)) {
            return "";
        }
        return text.replaceAll("[#*`>-]", "").trim();
    }
}
