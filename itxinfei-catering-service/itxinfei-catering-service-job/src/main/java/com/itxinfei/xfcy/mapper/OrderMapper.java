package com.itxinfei.catering.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.itxinfei.catering.entity.OrderEntity;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface OrderMapper extends BaseMapper<OrderEntity> {
}
