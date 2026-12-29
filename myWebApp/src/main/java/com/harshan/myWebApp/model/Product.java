package com.harshan.myWebApp.model;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.Data;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Data
@AllArgsConstructor 
@NoArgsConstructor //hibernate uses this to add a entity
@Entity
public class Product {
    @Id //this is the primary key
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Integer ProductId;
    private String ProductName;
    private int ProductPrice;
}
