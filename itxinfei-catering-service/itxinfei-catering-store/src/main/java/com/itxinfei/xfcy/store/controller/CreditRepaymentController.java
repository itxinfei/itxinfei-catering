package com.itxinfei.catering.store.controller;

import com.itxinfei.catering.store.entity.CreditRepayment;
import com.itxinfei.catering.store.service.CreditRepaymentServiceImpl;
import com.itxinfei.catering.store.service.ICreditRepaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

/**
 * 挂账还款 HTTP 端点：契约映射由 {@link ICreditRepaymentService} 上的 @HttpExchange 提供
 */
@RestController
public class CreditRepaymentController implements ICreditRepaymentService {

    @Autowired
    private CreditRepaymentServiceImpl creditRepaymentService;

    @Override
    public boolean repayment(CreditRepayment creditRepayment) {
        return creditRepaymentService.repayment(creditRepayment);
    }
}
