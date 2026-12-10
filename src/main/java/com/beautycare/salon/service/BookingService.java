package com.beautycare.salon.service;

import com.beautycare.salon.entity.Booking;
import com.beautycare.salon.entity.BeautyService;
import com.beautycare.salon.entity.ServiceType;
import com.beautycare.salon.repository.BookingRepository;
import com.beautycare.salon.repository.BeautyServiceRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BeautyServiceRepository beautyServiceRepository;

    public BookingService(
            BookingRepository bookingRepository,
            BeautyServiceRepository beautyServiceRepository) {

        this.bookingRepository = bookingRepository;
        this.beautyServiceRepository = beautyServiceRepository;
    }

    // Create a new booking
    public Booking createBooking(Booking booking) {

        BeautyService service = beautyServiceRepository
                .findById(booking.getServiceId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Selected service not found"
                ));

        if (Boolean.FALSE.equals(service.getAvailable())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected service is unavailable"
            );
        }

        if (booking.getServiceType() == ServiceType.HOME
                && (booking.getAddress() == null
                || booking.getAddress().isBlank())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Address is required for home service"
            );
        }

        // Use the actual service name from the database
        booking.setServiceName(service.getServiceName());

        return bookingRepository.save(booking);
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Get booking by ID
    public Booking getBookingById(Long id) {

        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found: " + id
                ));
    }
}