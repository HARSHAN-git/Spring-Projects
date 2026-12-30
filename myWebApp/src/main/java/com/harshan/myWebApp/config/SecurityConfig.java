package com.harshan.myWebApp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.POST, "/chat").permitAll()   // customers can chat
                .requestMatchers("/admin.html").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/**").hasRole("ADMIN")    // add
                .requestMatchers(HttpMethod.PUT, "/**").hasRole("ADMIN")     // update
                .requestMatchers(HttpMethod.DELETE, "/**").hasRole("ADMIN")  // delete
                .anyRequest().permitAll())
            .formLogin(Customizer.withDefaults())   // built-in login page
            //if we do not disable cross site request forgery(csrf) then it tries to send
            //a GET which is not handeled by spring security 
            .csrf(csrf -> csrf.disable());          // for local learning only
        return http.build();
    }
}