package com.itxinfei.catering.shop.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.itxinfei.catering.shop.entity.Brand;
import org.apache.ibatis.annotations.Mapper;

@Mapper
//@CacheNamespace(implementation= MybatisRedisCache.class,eviction=MybatisRedisCache.class)
public interface BrandMapper extends BaseMapper<Brand> {
}
