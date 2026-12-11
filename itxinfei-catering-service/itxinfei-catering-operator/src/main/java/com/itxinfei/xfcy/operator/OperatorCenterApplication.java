package com.itxinfei.catering.operator;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication(scanBasePackages = {"com.itxinfei.catering"})
@EnableDiscoveryClient
@MapperScan(basePackages = {"com.itxinfei.catering.operator.mapper"})
public class OperatorCenterApplication {

    public static void main(String[] args) {
        SpringApplication.run(OperatorCenterApplication.class, args);
    }
}
