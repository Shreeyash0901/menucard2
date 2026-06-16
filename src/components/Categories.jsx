import { useState } from 'react';

const Categories = ({ categories, filterItems }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleClick = (category) => {
    setActiveCategory(category);
    filterItems(category);
  };

  return (
    <div className="btn-container">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-btn ${
            activeCategory === category ? 'active' : ''
          }`}
          onClick={() => handleClick(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Categories;