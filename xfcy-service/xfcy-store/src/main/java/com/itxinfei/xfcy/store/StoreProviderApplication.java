package com.itxinfei.xfcy.store;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient
@MapperScan("com.itxinfei.xfcy.store.mapper")
@SpringBootApplication(scanBasePackages = {"com.itxinfei.xfcy"})
public class StoreProviderApplication {

    public static void main(String[] args) {
        SpringApplication.run(StoreProviderApplication.class, args);
    }
}
