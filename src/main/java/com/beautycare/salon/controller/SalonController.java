
package com.beautycare.salon.controller;

import com.beautycare.salon.entity.BeautyService;
import com.beautycare.salon.entity.ServiceType;
import com.beautycare.salon.service.SalonServiceManager;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class SalonController {

    private final SalonServiceManager serviceManager;

    public SalonController(SalonServiceManager serviceManager) {
        this.serviceManager = serviceManager;
    }

    // Display all beauty services
    @GetMapping
    public List<BeautyService> getAllServices() {
        return serviceManager.getAllServices();
    }

    // Display service by ID
    @GetMapping("/{id}")
    public BeautyService getServiceById(@PathVariable Long id) {
        return serviceManager.getServiceById(id);
    }

    // Add new beauty service
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BeautyService addService(
            @Valid @RequestBody BeautyService service) {
        return serviceManager.addService(service);
    }

    // Update beauty service
    @PutMapping("/{id}")
    public BeautyService updateService(
            @PathVariable Long id,
            @Valid @RequestBody BeautyService service) {
        return serviceManager.updateService(id, service);
    }

    // Delete beauty service
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteService(@PathVariable Long id) {
        serviceManager.deleteService(id);
    }

    // Display salon or home services
    @GetMapping("/type/{type}")
    public List<BeautyService> getServicesByType(
            @PathVariable ServiceType type) {
        return serviceManager.getServicesByType(type);
    }

    // Search services by category
    @GetMapping("/category/{category}")
    public List<BeautyService> getServicesByCategory(
            @PathVariable String category) {
        return serviceManager.getServicesByCategory(category);
    }
}
