import React, { useState, useEffect } from 'react';
import axios from '../auth/axios';
import './CustomizedEventForm.css';


const CustomizedEventForm = () => {
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [personCount, setPersonCount] = useState(1);
  const [userInfo, setUserInfo] = useState({ name: '', email: '', phone: '' });
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/categories')
      .then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    if (step === 4 && selectedCategories.length > 0) {
      axios.post('http://localhost:8000/api/services/by-categories', {
        categories: selectedCategories
      }).then(res => {
        setServices(res.data);
      });
    }
  }, [step, selectedCategories]);

  const toggleCategory = (id) => {
    setSelectedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const toggleService = (id) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const getServicePrice = (service, personCount = 1) => {
    const global = parseFloat(service.price || 0);
    const perPerson = parseFloat(service.price_per_person || 0);
    const perTable = parseFloat(service.price_per_table || 0);

    switch (service.pricing_type) {
      case 'global':
        return global;
      case 'per_person':
        return personCount * perPerson;
      case 'per_table':
        const tables = Math.ceil(personCount / 8);
        return tables * perTable;
      default:
        return 0;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/customized-events', {
        event_type: eventType,
        date: eventDate,
        person_count: personCount,
        capacity: personCount,
        categories: selectedCategories,
        services: selectedServices,
        user_name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
      });

      if (res.data && res.data.pdf_url) {
        setPdfUrl(res.data.pdf_url);
        alert(" Event Personalized Successfully! Receipt ready below.");
      } else {
        alert(" Event saved, but no receipt found.");
      }
    } catch (err) {
      alert("⚠ Something went wrong while submitting the event.");
      console.error(err);
    }
  };

  const selectedServiceDetails = services.filter(s => selectedServices.includes(s.id));
  const calculateTotal = () => {
    let total = 0;
    selectedServiceDetails.forEach(service => {
      total += getServicePrice(service, personCount);
    });
    return total.toFixed(2);
  };

  const validateStep = () => {
    switch (step) {
      case 1:
        return eventType !== '';
      case 2:
        return eventDate !== '';
      case 3:
        return selectedCategories.length > 0;
      case 4:
        return selectedServices.length > 0;
      case 5:
        return personCount > 0;
      default:
        return true;
    }
  };

  return (
    <div className="customized-event-container">
      <div className="progress-bar">
        {[1, 2, 3, 4, 5, 6].map((stepNumber) => (
          <div 
            key={stepNumber} 
            className={`progress-step ${step === stepNumber ? 'active' : ''} ${step > stepNumber ? 'completed' : ''}`}
          >
            <div className="step-number">{stepNumber}</div>
            <div className="step-label">
              {stepNumber === 1 && 'Type'}
              {stepNumber === 2 && 'Date'}
              {stepNumber === 3 && 'Categories'}
              {stepNumber === 4 && 'Services'}
              {stepNumber === 5 && 'People'}
              {stepNumber === 6 && 'Confirm'}
            </div>
          </div>
        ))}
      </div>

      <div className="form-content">
        {step === 1 && (
          <div className="form-step">
            <h3>Select Event Type</h3>
            <div className="event-type-options">
              <div 
                className={`event-type-card ${eventType === 'wedding' ? 'selected' : ''}`}
                onClick={() => setEventType('wedding')}
              >
                <div className="event-icon">💍</div>
                <h4>Wedding</h4>
              </div>
              <div 
                className={`event-type-card ${eventType === 'birthday' ? 'selected' : ''}`}
                onClick={() => setEventType('birthday')}
              >
                <div className="event-icon">🎂</div>
                <h4>Birthday</h4>
              </div>
              <div 
                className={`event-type-card ${eventType === 'academic' ? 'selected' : ''}`}
                onClick={() => setEventType('academic')}
              >
                <div className="event-icon">🎓</div>
                <h4>Academic</h4>
              </div>
              <div 
                className={`event-type-card ${eventType === 'Meeting' ? 'selected' : ''}`}
                onClick={() => setEventType('Meeting')}
              >
                <div className="event-icon">🎤</div>
                <h4>Meeting</h4>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="form-step">
            <h3>Select Event Date</h3>
            <input 
              type="date" 
              value={eventDate} 
              onChange={(e) => setEventDate(e.target.value)}
              className="date-input"
            />
          </div>
        )}

        {step === 3 && (
          <div className="form-step">
            <h3>Choose Categories</h3>
            <div className="category-grid">
              {categories.map((cat) => (
                <div 
                  key={cat.id}
                  className={`category-card ${selectedCategories.includes(cat.id) ? 'selected' : ''}`}
                  onClick={() => toggleCategory(cat.id)}
                >
                  <h4>{cat.name}</h4>
                  <p>{cat.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="form-step">
            <h3>Choose Services</h3>
            <div className="service-list">
              {services.map((service) => (
                <div 
                  key={service.id}
                  className={`service-card ${selectedServices.includes(service.id) ? 'selected' : ''}`}
                  onClick={() => toggleService(service.id)}
                >
                  <div className="service-info">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>
                  <div className="service-price">
                    {getServicePrice(service, personCount)} DA
                    <div className="pricing-type">{service.pricing_type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="form-step">
            <h3>How many people will attend?</h3>
            <div className="person-count-selector">
              <button 
                onClick={() => setPersonCount(prev => Math.max(1, prev - 1))}
                className="count-button"
              >
                -
              </button>
              <input
                type="number"
                value={personCount}
                onChange={(e) => setPersonCount(Math.max(1, parseInt(e.target.value) || 1))}
                min={1}
                className="count-input"
              />
              <button 
                onClick={() => setPersonCount(prev => prev + 1)}
                className="count-button"
              >
                +
              </button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="form-step">
            <form onSubmit={handleSubmit} className="confirmation-form">
              <h3>Confirm Your Event</h3>
              
              <div className="summary-section">
                <h4>Event Details</h4>
                <div className="summary-item">
                  <span>Event Type:</span>
                  <span>{eventType}</span>
                </div>
                <div className="summary-item">
                  <span>Date:</span>
                  <span>{eventDate}</span>
                </div>
                <div className="summary-item">
                  <span>Person Count:</span>
                  <span>{personCount}</span>
                </div>
              </div>

              <div className="services-section">
                <h4>Selected Services</h4>
                {selectedServiceDetails.map(service => (
                  <div key={service.id} className="service-summary">
                    <div>
                      <h5>{service.title}</h5>
                      <p>{service.description}</p>
                    </div>
                    <div className="service-price">
                      {getServicePrice(service, personCount)} MAD
                    </div>
                  </div>
                ))}
              </div>

              <div className="total-section">
                <h4>Total:</h4>
                <h3>{calculateTotal()} MAD</h3>
              </div>

              <div className="user-info-section">
                <h4>Your Information</h4>
                <input
                  placeholder="Full Name"
                  value={userInfo.name}
                  onChange={e => setUserInfo({ ...userInfo, name: e.target.value })}
                  required
                />
                <input
                  placeholder="Email Address"
                  type="email"
                  value={userInfo.email}
                  onChange={e => setUserInfo({ ...userInfo, email: e.target.value })}
                  required
                />
                <input
                  placeholder="Phone Number"
                  value={userInfo.phone}
                  onChange={e => setUserInfo({ ...userInfo, phone: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="submit-button">
                Confirm & Create Event
              </button>

              {pdfUrl && (
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="download-receipt">
                  Download Receipt
                </a>
              )}
            </form>
          </div>
        )}

        <div className="navigation-buttons">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="nav-button prev-button">
              Previous
            </button>
          )}
          {step < 6 ? (
            <button 
              onClick={() => validateStep() && setStep(step + 1)} 
              className={`nav-button next-button ${!validateStep() ? 'disabled' : ''}`}
              disabled={!validateStep()}
            >
              Next
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CustomizedEventForm;