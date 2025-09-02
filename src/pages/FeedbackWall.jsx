import React, { useState } from 'react';

function FeedbackWall() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, comment: '' });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setFeedbacks([form, ...feedbacks]);
    setForm({ name: '', rating: 5, comment: '' });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <select name="rating" value={form.rating} onChange={handleChange}>
          {[5,4,3,2,1].map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <input name="comment" placeholder="Comment" value={form.comment} onChange={handleChange} required />
        <button type="submit">Add Feedback</button>
      </form>

      <div style={{ marginTop: '20px' }}>
        {feedbacks.map((f, i) => (
          <div key={i} style={{ border: '1px solid #ccc', margin: '5px', padding: '5px' }}>
            {f.rating === '5' && <span>🌟 Featured</span>}
            <p><strong>{f.name}</strong> ({f.rating}⭐)</p>
            <p>{f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeedbackWall;
