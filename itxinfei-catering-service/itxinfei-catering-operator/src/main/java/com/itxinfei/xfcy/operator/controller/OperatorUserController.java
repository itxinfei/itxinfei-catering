package com.itxinfei.catering.operator.controller;

import com.itxinfei.catering.http.PageResult;
import com.itxinfei.catering.operator.entity.OperatorUser;
import com.itxinfei.catering.operator.service.IOperatorUserService;
import com.itxinfei.catering.operator.service.OperatorUserServiceImpl;
import com.itxinfei.catering.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

/**
 * 运营人员 HTTP 端点：契约映射由 {@link IOperatorUserService} 上的 @HttpExchange 提供
 */
@RestController
public class OperatorUserController implements IOperatorUserService {

    @Autowired
    private OperatorUserServiceImpl operatorUserService;

    @Override
    public PageResult<OperatorUser> queryPageByName(int pageNum, int pageSize, String name) {
        return operatorUserService.queryPageByName(pageNum, pageSize, name);
    }

    @Override
    public Result login(String loginName, String loginPass) {
        return operatorUserService.login(loginName, loginPass);
    }
}
