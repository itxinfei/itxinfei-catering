package com.itxinfei.catering;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient
@SpringBootApplication(scanBasePackages = {"com.itxinfei.catering"})
public class EnterpriseWebApplication {

    public static void main(String[] args) {
        SpringApplication.run(EnterpriseWebApplication.class, args);
    }

}
