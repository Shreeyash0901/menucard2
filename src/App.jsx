import { useState } from 'react';
import Menu from './components/Menu';
import Categories from './components/Categories';
import items from './data';
import './App.css';
const allCategories = [
  'all',
  ...new Set(items.map((item) => item.category)),
];

function App() {
  const [menuItems, setMenuItems] = useState(items);

  const filterItems = (category) => {
    if (category === 'all') {
      setMenuItems(items);
      return;
    }

    const filteredItems = items.filter(
      (item) => item.category === category
    );

    setMenuItems(filteredItems);
  };

  return (
    <main>
      <section className="menu section">
        <div className="title">
          <h2>Our Menu</h2>
          <div className="underline"></div>
        </div>

        <Categories
          categories={allCategories}
          filterItems={filterItems}
        />

        <Menu items={menuItems} />

        <footer className="footer">
  <h4>Shreeyash Helchal</h4>
  <p>Fullstack Developer</p>
  <div className="footer-contact">
    <span>📞 8766436683</span>
    <span>✉️ itsmeyash02@gmail.com</span>
  </div>
  <p className="copyright">
    © {new Date().getFullYear()} Shreeyash Helchal. All Rights Reserved.
  </p>
</footer>

      </section>
    </main>
  );
}

export default App;