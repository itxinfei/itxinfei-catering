package com.itxinfei.catering.sms.listener;

import com.alibaba.fastjson2.JSON;
import com.aliyun.dysmsapi20170525.Client;
import com.aliyun.dysmsapi20170525.models.SendSmsRequest;
import com.aliyun.dysmsapi20170525.models.SendSmsResponse;
import com.aliyun.teaopenapi.models.Config;
import com.itxinfei.catering.constants.SystemCode;
import com.itxinfei.catering.sms.SmsObject;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * 短信发送监听器：消费账号相关短信消息，调用阿里云短信 OpenAPI 发送。
 * 未配置 AccessKey 时只记录日志，保证 MQ 消费者服务本身可启动。
 */
@Component
@Slf4j
public class SmsMessageListener {

    private static final String DEFAULT_ENDPOINT = "dysmsapi.aliyuncs.com";

    @Value("${aliyun.sms.access-key-id:}")
    private String accessKeyId;

    @Value("${aliyun.sms.access-key-secret:}")
    private String accessKeySecret;

    @Value("${aliyun.sms.endpoint:" + DEFAULT_ENDPOINT + "}")
    private String endpoint;

    @RabbitListener(queues = SystemCode.SMS_ACCOUNT_QUEUE)
    public void getAccountMessage(String message) {

        log.info("发送短信监听类接收到了消息：{}", message);

        if (accessKeyId == null || accessKeyId.isBlank()) {
            log.warn("未配置阿里云短信 AccessKey（aliyun.sms.access-key-id），跳过短信发送");
            return;
        }

        SmsObject smsObject = JSON.parseObject(message, SmsObject.class);

        SendSmsResponse response = this.sendSms(smsObject.getPhoneNumber(), smsObject.getSignName(),
                smsObject.getTemplateCode(), smsObject.getTemplateJsonParam());

        log.info("短信发送结果：{}", JSON.toJSONString(response.getBody()));
    }

    private SendSmsResponse sendSms(String phoneNumber, String signName, String templateCode, String templateJsonParam) {
        try {
            Config config = new Config()
                    .setAccessKeyId(accessKeyId)
                    .setAccessKeySecret(accessKeySecret)
                    .setEndpoint(endpoint);
            Client client = new Client(config);
            SendSmsRequest request = new SendSmsRequest()
                    .setPhoneNumbers(phoneNumber)
                    .setSignName(signName)
                    .setTemplateCode(templateCode)
                    .setTemplateParam(templateJsonParam);
            return client.sendSms(request);
        } catch (Exception e) {
            // 不再吞异常，记录后由 AMQP 重试策略接管
            log.error("短信发送失败, phone={}, templateCode={}", phoneNumber, templateCode, e);
            throw new RuntimeException("短信发送失败", e);
        }
    }
}