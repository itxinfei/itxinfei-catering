package com.itxinfei.catering.order.service;

import com.baomidou.mybatisplus.spring.service.impl.ServiceImpl;
import com.itxinfei.catering.constants.OrderPayType;
import com.itxinfei.catering.constants.SystemCode;
import com.itxinfei.catering.entity.OrderEntity;
import com.itxinfei.catering.entity.ReverseOrder;
import com.itxinfei.catering.exception.BussinessException;
import com.itxinfei.catering.order.mapper.ReverseOrderMapper;
import com.itxinfei.catering.order.service.reverse.OrderReverseHandler;
import com.itxinfei.catering.store.entity.Table;
import com.itxinfei.catering.store.service.ITableService;
import com.itxinfei.catering.tenant.TenantContext;
import lombok.extern.slf4j.Slf4j;
import org.apache.seata.spring.annotation.GlobalTransactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 反结账服务：订单状态回退 + 按支付方式的撤销动作（如挂账回退主体欠款），跨库写走 Seata 全局事务
 */
@Slf4j
@Service("reverseOrderService")
public class ReverseOrderServiceImpl extends ServiceImpl<ReverseOrderMapper, ReverseOrder> {

    @Autowired
    private OrderServiceImpl orderService;

    @Autowired
    private ITableService tableService;

    //按支付方式分派的撤销处理器（Spring 自动收集全部实现）
    @Autowired(required = false)
    private List<OrderReverseHandler> reverseHandlers;

    //跨 order/store 两库写（撤销挂账要回写挂账主体与流水），必须走 Seata 全局事务
    @GlobalTransactional
    public boolean reverse(ReverseOrder reverseOrder) {

        //K7：反结账前校验订单存在且已支付，避免裸调端点反结未付订单
        String orderId = reverseOrder.getOrderId();
        OrderEntity orderEntity = orderService.getById(orderId);
        if (orderEntity == null) {
            throw new BussinessException("订单不存在");
        }
        if (orderEntity.getPayStatus() == null
                || orderEntity.getPayStatus() != SystemCode.ORDER_STATUS_PAYED) {
            throw new BussinessException("订单未支付，不能反结账");
        }
        //修改原有订单的支付状态为未支付
        orderEntity.setPayStatus(SystemCode.ORDER_STATUS_NOTPAY);
        orderService.updateById(orderEntity);

        //撤销原支付动作：订单已回到未付而外部数据（挂账/储值/积分等）留存会形成双标状态。
        //按 payType 找对应处理器；找不到只告警不阻断（新增支付方式时若漏注册会在日志里显形）
        Integer payType = orderEntity.getPayType();
        boolean handled = false;
        for (OrderReverseHandler handler : reverseHandlers) {
            if (handler.support(payType)) {
                handler.reverse(orderId);
                handled = true;
                break;
            }
        }
        if (!handled && isExternalAccountPay(payType)) {
            //仅“有平台侧账务”的支付方式缺撤销处理器才是问题，需要人工介入；
            //现金/扫码等即时支付无平台账务可撤，属正常路径
            log.warn("反结账未找到支付方式的撤销处理器, orderId={}, payType={}", orderId, payType);
        }

        // 反结账后订单回到未付，桌台必须恢复为已开桌：否则桌台空闲却压着一张未付单，
        // 而 openTable 只看桌台状态，会导致同一桌台被重复开台、旧单永久悬挂。
        Table table = tableService.getById(orderEntity.getTableId());
        if (table != null && !Integer.valueOf(SystemCode.TABLE_STATUS_OPENED).equals(table.getStatus())) {
            table.setStatus(SystemCode.TABLE_STATUS_OPENED);
            tableService.updateById(table);
        }

        //向反结账表插入一条记录
        reverseOrder.setCreateTime(LocalDateTime.now());
        reverseOrder.setOrderNumber(orderEntity.getOrderNumber());
        reverseOrder.setTableId(orderEntity.getTableId());
        //反结账金额：优先实付金额，未记录（null 或 0）时回退订单总额（否则历史单会恒为 0）
        Integer payAmount = orderEntity.getPayAmount();
        reverseOrder.setAmount(payAmount == null || payAmount <= 0
                ? orderEntity.getTotalAmount() : payAmount);
        reverseOrder.setOperatorName(TenantContext.getLoginUserName());
        //status：0 失败 1 成功；走到这里说明校验与订单状态修改已完成，固定记成功
        reverseOrder.setStatus(1);


        return this.save(reverseOrder);
    }

    /**
     * 反结时是否需要撤销平台侧外部账务：目前只有挂账会占用挂账主体额度，
     * 现金/微信/支付宝/银行卡/免单均为即时支付，没有平台账务可撤。
     */
    private boolean isExternalAccountPay(Integer payType) {
        return payType != null && payType.equals(OrderPayType.CREDIT.getType());
    }

}
