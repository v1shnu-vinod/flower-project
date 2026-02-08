package com.flower.backend.controller;

import com.flower.backend.entity.Flower;
import com.flower.backend.repository.FlowerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flowers")
@CrossOrigin(origins = "http://localhost:5173")
public class FlowerController {

    private final FlowerRepository flowerRepository;

    public FlowerController(FlowerRepository flowerRepository) {
        this.flowerRepository = flowerRepository;
    }

    @GetMapping
    public List<Flower> getAllFlowers() {
        return flowerRepository.findAll();
    }

    @PostMapping
    public Flower addFlower(@RequestBody Flower flower) {
        return flowerRepository.save(flower);
    }

    @PutMapping("/{id}")
    public Flower updateFlower(@PathVariable Long id, @RequestBody Flower flowerDetails) {
        Flower flower = flowerRepository.findById(id).orElseThrow(() -> new RuntimeException("Flower not found"));
        flower.setFlowerName(flowerDetails.getFlowerName());
        flower.setFlowerSize(flowerDetails.getFlowerSize());
        flower.setFlowerColour(flowerDetails.getFlowerColour());
        flower.setFlowerPrice(flowerDetails.getFlowerPrice());
        return flowerRepository.save(flower);
    }

    @DeleteMapping("/{id}")
    public void deleteFlower(@PathVariable Long id) {
        flowerRepository.deleteById(id);
    }
}
