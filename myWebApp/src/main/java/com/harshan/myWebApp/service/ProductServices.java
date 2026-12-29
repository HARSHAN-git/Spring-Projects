package com.harshan.myWebApp.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.harshan.myWebApp.model.Product;
import com.harshan.myWebApp.repo.ProductRepo;
@Service
public class ProductServices {
    @Autowired
    ProductRepo repo;
    public List<Product> getProduct(){
        return repo.findAll();
    }

    public Product getProductById(int id){
        return repo.findById(id).orElse(new Product(0,"No Such Item",0));
    }
    public void addProduct(Product prod){
        repo.save(prod);
    }
    public void updateProduct(Product prod){
        repo.save(prod); //if data is there then it will update
    }
    public void deleteProductById(int id){
        repo.deleteById(id);
    }
}
