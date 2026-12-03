package com.itxinfei.xfcy.order.controller;

import com.itxinfei.xfcy.entity.ReverseOrder;
import com.itxinfei.xfcy.order.service.ReverseOrderServiceImpl;
import com.itxinfei.xfcy.service.IReverseOrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

/**
 * 反结账 HTTP 端点：契约映射由 {@link IReverseOrderService} 上的 @HttpExchange 提供
 */
@RestController
public class ReverseOrderController implements IReverseOrderService {

    @Autowired
    private ReverseOrderServiceImpl reverseOrderService;

    @Override
    public boolean reverse(ReverseOrder reverseOrder) {
        return reverseOrderService.reverse(reverseOrder);
    }
}
