import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [bookingMessage, setBookingMessage] = useState('')
  const [bookingError, setBookingError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    serviceId: '',
    serviceType: 'SALON',
    appointmentDate: '',
    address: ''
  })

  // Load services from Spring Boot
  useEffect(() => {
    fetchServices()
  }, [])

  async function fetchServices() {
    try {
      setLoading(true)
      setApiError('')

      const response = await fetch('/api/services')

      if (!response.ok) {
        throw new Error('Unable to load services')
      }

      const data = await response.json()
      setServices(data)
    } catch (error) {
      setApiError(
        'Unable to connect to the backend. Please check whether Spring Boot is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))

    setBookingMessage('')
    setBookingError('')
  }

  async function handleBooking(event) {
    event.preventDefault()

    setBookingMessage('')
    setBookingError('')

    if (form.serviceType === 'HOME' && !form.address.trim()) {
      setBookingError('Please enter your home address.')
      return
    }

    const selectedService = services.find(
      service => String(service.id) === form.serviceId
    )

    if (!selectedService) {
      setBookingError('Please select a valid service.')
      return
    }

    const bookingData = {
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      serviceId: Number(form.serviceId),
      serviceName: selectedService.serviceName,
      serviceType: form.serviceType,
      appointmentDate: form.appointmentDate,
      address: form.serviceType === 'HOME' ? form.address.trim() : ''
    }

    try {
      setSubmitting(true)

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Booking failed. Please try again.'
        )
      }

      setBookingMessage(
        `Booking successful! Your booking ID is ${result.id ?? 'created'}.`
      )

      setForm({
        customerName: '',
        phone: '',
        serviceId: '',
        serviceType: 'SALON',
        appointmentDate: '',
        address: ''
      })
    } catch (error) {
      setBookingError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const today = new Date()
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-')

  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="#home">BeautyCare</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#booking">Book Appointment</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO BEAUTYCARE</p>
            <h1>Feel Beautiful.<br />Look Confident.</h1>
            <p>
              Professional beauty and salon services,
              available at our salon or at your home.
            </p>
            <a href="#services" className="primary-button">
              Explore Services
            </a>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <p className="eyebrow">WHAT WE OFFER</p>
            <h2>Our Beauty Services</h2>
            <p>Choose a service that makes you feel your best.</p>
          </div>

          {loading && <p className="info-message">Loading services...</p>}

          {apiError && (
            <div className="error-message">
              {apiError}
              <button onClick={fetchServices}>Try Again</button>
            </div>
          )}

          {!loading && !apiError && services.length === 0 && (
            <p className="info-message">
              No services are currently available.
            </p>
          )}

          <div className="services-grid">
            {services.map(service => (
              <article className="service-card" key={service.id}>
                <div className="service-icon">✦</div>
                <p className="service-category">{service.category}</p>
                <h3>{service.serviceName}</h3>
                <p className="service-description">
                  {service.description || 'Professional beauty care service.'}
                </p>

                <div className="service-details">
                  <strong>₹{service.price}</strong>
                  <span>{service.durationMinutes} minutes</span>
                </div>

                <p className="service-type">
                  {service.serviceType === 'HOME'
                    ? 'Home Service'
                    : 'Salon Service'}
                </p>

                <button
                  className="secondary-button"
                  disabled={service.available === false}
                  onClick={() => {
                    setForm(previous => ({
                      ...previous,
                      serviceId: String(service.id),
                      serviceType: service.serviceType || 'SALON'
                    }))
                    document.getElementById('booking')?.scrollIntoView({
                      behavior: 'smooth'
                    })
                  }}
                >
                  {service.available === false
                    ? 'Unavailable'
                    : 'Book This Service'}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="booking-section" id="booking">
          <div className="section-heading">
            <p className="eyebrow">RESERVE YOUR VISIT</p>
            <h2>Book Your Appointment</h2>
            <p>Enter your details to request an appointment.</p>
          </div>

          <form className="booking-form" onSubmit={handleBooking}>
            <label htmlFor="customerName">Customer Name</label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              placeholder="Enter your full name"
              value={form.customerName}
              onChange={handleChange}
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter 10-digit phone number"
              value={form.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />

            <label htmlFor="serviceId">Select Service</label>
            <select
              id="serviceId"
              name="serviceId"
              value={form.serviceId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a service</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.serviceName} - ₹{service.price}
                </option>
              ))}
            </select>

            <label htmlFor="serviceType">Service Location</label>
            <select
              id="serviceType"
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              required
            >
              <option value="SALON">At Salon</option>
              <option value="HOME">At Home</option>
            </select>

            {form.serviceType === 'HOME' && (
              <>
                <label htmlFor="address">Home Address</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter your complete address"
                  value={form.address}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label htmlFor="appointmentDate">Appointment Date</label>
            <input
              id="appointmentDate"
              name="appointmentDate"
              type="date"
              min={minimumDate}
              value={form.appointmentDate}
              onChange={handleChange}
              required
            />

            {bookingError && (
              <p className="error-message">{bookingError}</p>
            )}

            {bookingMessage && (
              <p className="success-message">{bookingMessage}</p>
            )}

            <button
              className="primary-button submit-button"
              type="submit"
              disabled={submitting || loading || services.length === 0}
            >
              {submitting ? 'Submitting...' : 'Confirm Booking'}
            </button>
          </form>
        </section>

        <section className="contact-section" id="contact">
          <h2>Contact BeautyCare</h2>
          <p>We look forward to taking care of you.</p>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} BeautyCare. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App