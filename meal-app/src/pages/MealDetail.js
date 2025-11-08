import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styles from './MealDetail.module.css';

function MealDetail() {
  const { id } = useParams(); // Get meal ID from URL
  const [meal, setMeal] = useState(null);

  // Fetch meal details using ID
  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setMeal(data.meals[0]));
  }, [id]);

  // Extract ingredients and measurements
  const getIngredients = () => {
    const ingredients = [];
    if (!meal) return ingredients;
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  };

  return (
    <div className={styles.container}>
      {meal ? (
        <>
          <div className={styles.header}>
            <h2>{meal.strMeal}</h2>
            <img
              className={styles.image}
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />
            <p className={styles.meta}>
              <strong>Category:</strong> {meal.strCategory} | <strong>Area:</strong> {meal.strArea}
            </p>
          </div>

          <h3 className={styles.sectionTitle}>Ingredients</h3>
          <ul className={styles.ingredients}>
            {getIngredients().map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3 className={styles.sectionTitle}>Instructions</h3>
          <p>{meal.strInstructions}</p>

          {meal.strYoutube && (
            <div className={styles.video}>
              <h3 className={styles.sectionTitle}>Watch Recipe</h3>
              <iframe
                width="100%"
                height="315"
                src={meal.strYoutube.replace('watch?v=', 'embed/')}
                title="YouTube video player"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          )}
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default MealDetail;
