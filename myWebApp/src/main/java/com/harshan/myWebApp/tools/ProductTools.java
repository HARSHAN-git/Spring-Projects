package com.harshan.myWebApp.tools;

import java.util.List;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.harshan.myWebApp.model.Product;
import com.harshan.myWebApp.service.ProductServices;

@Component
public class ProductTools {
    @Autowired
    private ProductServices services;

    @Tool(description = "Get all products available in the shop, from the database")
    public List<Product> getProduct() {
        System.out.println(">>> AI is reading the database");
        return services.getProduct();
    }
}