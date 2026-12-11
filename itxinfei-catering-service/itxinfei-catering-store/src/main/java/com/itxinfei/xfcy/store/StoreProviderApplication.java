package com.itxinfei.catering.store;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient
@MapperScan("com.itxinfei.catering.store.mapper")
@SpringBootApplication(scanBasePackages = {"com.itxinfei.catering"})
public class StoreProviderApplication {

    public static void main(String[] args) {
        SpringApplication.run(StoreProviderApplication.class, args);
    }
}
