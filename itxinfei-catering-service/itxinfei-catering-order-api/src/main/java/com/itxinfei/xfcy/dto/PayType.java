package com.itxinfei.catering.dto;

import com.itxinfei.catering.constants.OrderPayType;

/**
 * 支付方式名称字典。
 * 枚举值真源是 {@link OrderPayType}，此处只做翻译，避免第二份枚举漏项
 * （挂账 5 曾缺失，导致报表里支付方式名称显示为空）。
 */
public final class PayType {

    private PayType() {
    }

    /**
     * 根据支付类型值获取展示名称，未匹配时返回 null。
     * @param value 支付类型值，见 {@link OrderPayType}
     */
    public static String getName(int value){
        for (OrderPayType p : OrderPayType.values()){
            if (p.getType() == value) {
                return p.getDesc();
            }
        }
        return null;
    }
}
