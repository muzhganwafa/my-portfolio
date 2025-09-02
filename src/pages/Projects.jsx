import React, { useState } from 'react';

const projectList = [
  { name: 'Project A', tech: 'React', desc: 'Short description' },
  { name: 'Project B', tech: 'JS', desc: 'Short description' }
];

function Projects() {
  const [openDetails, setOpenDetails] = useState(null);

  return (
    <div>
      {projectList.map((p, i) => (
        <div key={i} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <button onClick={() => setOpenDetails(openDetails === i ? null : i)}>
            {openDetails === i ? 'Hide Details' : 'View Details'}
          </button>
          {openDetails === i && (
            <p>Built With: {p.tech}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default Projects;
