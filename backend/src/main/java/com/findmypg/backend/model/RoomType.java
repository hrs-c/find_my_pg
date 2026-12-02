package com.findmypg.backend.model;

import jakarta.persistence.Embeddable;
import lombok.Data;

@Data
@Embeddable
public class RoomType {
    private String type;
    private Double price;
    private Integer available;
}
