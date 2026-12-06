
package com.beautycare.salon.repository;

import com.beautycare.salon.entity.BeautyService;
import com.beautycare.salon.entity.ServiceType;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BeautyServiceRepository
        extends JpaRepository<BeautyService, Long> {

    List<BeautyService> findByServiceType(ServiceType serviceType);

    List<BeautyService> findByCategoryIgnoreCase(String category);

}
