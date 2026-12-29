package com.harshan.myWebApp.repo;
import  org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.harshan.myWebApp.model.Product;

@Repository
public interface ProductRepo extends JpaRepository<Product,Integer>{
        
}
