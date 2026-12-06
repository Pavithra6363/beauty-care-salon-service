
package com.beautycare.salon.service;

import com.beautycare.salon.entity.BeautyService;
import com.beautycare.salon.entity.ServiceType;
import com.beautycare.salon.repository.BeautyServiceRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SalonServiceManager {

    private final BeautyServiceRepository repository;

    public SalonServiceManager(BeautyServiceRepository repository) {
        this.repository = repository;
    }

    // Get all services
    public List<BeautyService> getAllServices() {
        return repository.findAll();
    }

    // Get service by ID
    public BeautyService getServiceById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Service not found: " + id));
    }

    // Add a new service
    public BeautyService addService(BeautyService service) {
        return repository.save(service);
    }

    // Update an existing service
    public BeautyService updateService(
            Long id, BeautyService updatedService) {

        BeautyService existing = getServiceById(id);

        existing.setServiceName(updatedService.getServiceName());
        existing.setCategory(updatedService.getCategory());
        existing.setDescription(updatedService.getDescription());
        existing.setPrice(updatedService.getPrice());
        existing.setServiceType(updatedService.getServiceType());
        existing.setDurationMinutes(updatedService.getDurationMinutes());
        existing.setAvailable(updatedService.getAvailable());

        return repository.save(existing);
    }

    // Delete service
    public void deleteService(Long id) {
        BeautyService existing = getServiceById(id);
        repository.delete(existing);
    }

    // Get salon or home services
    public List<BeautyService> getServicesByType(ServiceType type) {
        return repository.findByServiceType(type);
    }

    // Search by category
    public List<BeautyService> getServicesByCategory(String category) {
        return repository.findByCategoryIgnoreCase(category);
    }
}
