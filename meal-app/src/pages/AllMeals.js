import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AllMeals.module.css';

function AllMeals() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const fetchAllMeals = async () => {
      const categoriesRes = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
      const categoriesData = await categoriesRes.json();

      let allMeals = [];

      for (const category of categoriesData.categories) {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category.strCategory}`);
        const data = await res.json();
        allMeals = [...allMeals, ...data.meals];
      }

      setMeals(allMeals);
    };

    fetchAllMeals();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>All Meals</h2>
      <div className={styles.grid}>
        {meals.map((meal) => (
          <Link to={`/meal/${meal.idMeal}`} key={meal.idMeal} className={styles.link}>
            <div className={styles.card}>
              <img src={meal.strMealThumb} alt={meal.strMeal} className={styles.image} />
              <p className={styles.name}>{meal.strMeal}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AllMeals;
