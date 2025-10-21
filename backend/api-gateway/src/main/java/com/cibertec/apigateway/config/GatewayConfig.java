package com.cibertec.apigateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator routeLocator(RouteLocatorBuilder builder) {
        return builder.routes()
                .route("auth-service", r -> r.path("/auth/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://AUTH-SERVICE"))
                .route("catalog-service", r -> r.path("/catalog/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://CATALOG-SERVICE"))
                .route("appointment-service", r -> r.path("/appointments/**")
                        .filters(f -> f.stripPrefix(1))
                        .uri("lb://APPOINTMENT-SERVICE"))
                .build();
    }
}