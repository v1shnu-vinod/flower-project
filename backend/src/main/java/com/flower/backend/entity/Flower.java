package com.flower.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "flowers")
public class Flower {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "flower_name", nullable = false)
    private String flowerName;

    @Column(name = "flower_size")
    private String flowerSize;

    @Column(name = "flower_colour")
    private String flowerColour;

    @Column(name = "flower_price")
    private BigDecimal flowerPrice;

    @Column(name = "row_insert_date", insertable = false, updatable = false)
    private LocalDateTime rowInsertDate;

    // getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFlowerName() {
        return flowerName;
    }

    public void setFlowerName(String flowerName) {
        this.flowerName = flowerName;
    }

    public String getFlowerSize() {
        return flowerSize;
    }

    public void setFlowerSize(String flowerSize) {
        this.flowerSize = flowerSize;
    }

    public String getFlowerColour() {
        return flowerColour;
    }

    public void setFlowerColour(String flowerColour) {
        this.flowerColour = flowerColour;
    }

    public BigDecimal getFlowerPrice() {
        return flowerPrice;
    }

    public void setFlowerPrice(BigDecimal flowerPrice) {
        this.flowerPrice = flowerPrice;
    }

    public LocalDateTime getRowInsertDate() {
        return rowInsertDate;
    }
}
