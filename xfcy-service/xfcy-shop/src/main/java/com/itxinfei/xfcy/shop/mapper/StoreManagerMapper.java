package com.itxinfei.xfcy.shop.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.itxinfei.xfcy.shop.entity.StoreManager;
import org.apache.ibatis.annotations.Mapper;

@Mapper
//@CacheNamespace(implementation= MybatisRedisCache.class,eviction=MybatisRedisCache.class)
public interface StoreManagerMapper extends BaseMapper<StoreManager> {
}
