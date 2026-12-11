package com.itxinfei.catering.operator.controller;

import com.itxinfei.catering.operator.entity.SysDictionary;
import com.itxinfei.catering.operator.service.ISysDictService;
import com.itxinfei.catering.operator.service.SysDictServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 系统字典 HTTP 端点：契约映射由 {@link ISysDictService} 上的 @HttpExchange 提供
 */
@RestController
public class SysDictController implements ISysDictService {

    @Autowired
    private SysDictServiceImpl sysDictService;

    @Override
    public List<SysDictionary> getDictionaryList(String category) {
        return sysDictService.getDictionaryList(category);
    }
}
