import axios from "axios";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { webhookUrl, orderData, msgType } = req.body;
    const { orderInfo, eventType, wechatMessage, wechatMarkdown } = orderData;

    // 根据类型选择消息格式
    const payload = msgType === "markdown" ? wechatMarkdown : wechatMessage;

    // 发送到企业微信机器人
    const response = await axios.post(webhookUrl, payload, {
      headers: { "Content-Type": "application/json" }
    });

    // 返回成功结果
    res.json({
      success: true,
      orderNumber: orderInfo?.order_number,
      eventType,
      messageType: msgType,
      response: response.data
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}