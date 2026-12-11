package com.itxinfei.catering.order.mapper;


import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.itxinfei.catering.dto.PayTypeCollectDTO;
import com.itxinfei.catering.entity.OrderEntity;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import java.time.LocalDate;
import java.util.List;

/**
 * <p>
 * 订单主表 Mapper 接口
 * </p>
 */
@Mapper
public interface OrderMapper extends BaseMapper<OrderEntity> {

    /**
     * 收款方式构成：按支付方式统计已付款订单笔数（实时口径，走 t_order）。
     * 聚合结果落在 DTO 上，避免往 OrderEntity 塞临时字段污染对外响应。
     * 多租户条件由 TenantLineInnerInterceptor 追加。
     */
    @Select("SELECT pay_type AS payType, COUNT(*) AS totalCount FROM t_order " +
            "WHERE is_deleted = 0 AND pay_status = 1 " +
            "AND last_update_time >= #{start} AND last_update_time < #{end} " +
            "GROUP BY pay_type")
    List<PayTypeCollectDTO> selectPayTypeCount(@Param("start") LocalDate start,
                                               @Param("end") LocalDate end);

}
