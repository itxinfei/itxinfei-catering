package com.itxinfei.xfcy.store.controller;

import com.itxinfei.xfcy.http.PageResult;
import com.itxinfei.xfcy.store.entity.SellCalculation;
import com.itxinfei.xfcy.store.service.ISellCalculationService;
import com.itxinfei.xfcy.store.service.SellCalculationServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 沽清 HTTP 端点：契约映射由 {@link ISellCalculationService} 上的 @HttpExchange 提供
 */
@RestController
public class SellCalculationController implements ISellCalculationService {

    @Autowired
    private SellCalculationServiceImpl sellCalculationService;

    @Override
    public PageResult<SellCalculation> queryPage(int pageNum, int pageSize, String dishName, Integer dishType) {
        return sellCalculationService.queryPage(pageNum, pageSize, dishName, dishType);
    }

    @Override
    public Integer getRemainderCount(String dishId) {
        return sellCalculationService.getRemainderCount(dishId);
    }

    @Override
    public void decrease(String dishId, Integer dishNumber) {
        sellCalculationService.decrease(dishId, dishNumber);
    }

    @Override
    public void add(String dishId, int dishNumber) {
        sellCalculationService.add(dishId, dishNumber);
    }

    @Override
    public boolean save(SellCalculation sellCalculation) {
        return sellCalculationService.save(sellCalculation);
    }

    @Override
    public boolean removeByIds(List<String> ids) {
        return sellCalculationService.removeByIds(ids);
    }
}
