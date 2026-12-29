package com.harshan.myWebApp.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.harshan.myWebApp.tools.ProductTools;
import com.harshan.myWebApp.model.DTO;

@RestController
public class ShoppingController {
    private ChatClient agent;  //this the chat model from spring ai ,gotta construct it below
    public ShoppingController(ChatClient.Builder builder,ProductTools productTools){
        this.agent=builder.
        defaultSystem("""
                    You are a shop assistant. Use your tools to check products.
                    Only mention products and details that the tools return.
                    If we don't have something, say so. Prices are in INR.
                    Keep replies short, in plain text without tables.
                    """)
        .defaultTools(productTools)
        .build();
    }
    @PostMapping("/chat")
    public String chat(@RequestBody DTO request){
        String message=request.getMessage();
        return agent.prompt().user(message).call().content();
    }
}
