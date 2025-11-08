import React, { useEffect, useState } from 'react';
import styles from './Home.module.css';

function Home() {
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/random.php')
      .then(res => res.json())
      .then(data => setMeal(data.meals[0]));
  }, []);

  return (
    <div className={styles.homeContainer}>
      <div className={styles.content}>
        <h2 className={styles.welcome}>Welcome to Meal App</h2>
        {meal && (
          <div className={styles.mealCard}>
            <h3 className={styles.mealName}>{meal.strMeal}</h3>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className={styles.mealImage}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
