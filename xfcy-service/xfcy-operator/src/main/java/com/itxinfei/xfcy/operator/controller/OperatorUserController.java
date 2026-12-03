package com.itxinfei.xfcy.operator.controller;

import com.itxinfei.xfcy.http.PageResult;
import com.itxinfei.xfcy.operator.entity.OperatorUser;
import com.itxinfei.xfcy.operator.service.IOperatorUserService;
import com.itxinfei.xfcy.operator.service.OperatorUserServiceImpl;
import com.itxinfei.xfcy.utils.Result;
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
