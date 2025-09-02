import React, { useState, useEffect } from 'react';

const initialData = JSON.parse(localStorage.getItem('contactData')) || {
  name: '',
  email: '',
  message: ''
};

function ContactForm() {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  
  useEffect(() => {
    localStorage.setItem('contactData', JSON.stringify(form));
  }, [form]);

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = 'Name is required';
    if (!form.message) newErrors.message = 'Message is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = 'Invalid email';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setForm({ name: '', email: '', message: '' });
    localStorage.removeItem('contactData');
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <div style={{ color: 'red' }}>{errors.name}</div>

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <div style={{ color: 'red' }}>{errors.email}</div>

        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />
        <div style={{ color: 'red' }}>{errors.message}</div>

        <button type="submit">Send</button>
      </form>

      {showToast && <div style={{ background: 'lightgreen', padding: '10px' }}>Thank you, {form.name || 'Guest'}! Your message was sent.</div>}

      <div style={{ marginTop: '20px' }}>
        <h3>Live Preview:</h3>
        <p><strong>Name:</strong> {form.name}</p>
        <p><strong>Email:</strong> {form.email}</p>
        <p><strong>Message:</strong> {form.message}</p>
      </div>
    </div>
  );
}

export default ContactForm;
