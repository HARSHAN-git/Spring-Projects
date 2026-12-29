package com.harshan.myWebApp.controller;
import  java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.harshan.myWebApp.model.Product;
import com.harshan.myWebApp.service.ProductServices;

@RestController
public class ProductController {
    @Autowired
    ProductServices service;

    @GetMapping("/products")
    public List<Product> getProduct(){
        return service.getProduct();
    }
    @GetMapping("/products/{id}")
    public Product getProductById(@PathVariable int id){
        return service.getProductById(id);
    }
    @PostMapping("/products")
    public void addProduct(@RequestBody Product prod){ 
        service.addProduct(prod);
    }
    @PutMapping("/products")
    public void updateProduct(@RequestBody Product prod){
        service.updateProduct(prod);
    } 
    @DeleteMapping("/products/{id}")
    public void deleteProductById(@PathVariable int id){
        service.deleteProductById(id);
    }
}
