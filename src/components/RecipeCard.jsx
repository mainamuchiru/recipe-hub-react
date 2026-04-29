function RecipeCard({ recipe }) {
  return (
    <div>
      <h2>{recipe.title}</h2>
      <h3>Ingredients:</h3>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
      <p>
        <strong> Instructions: </strong> {recipe.instructions}
      </p>
    </div>
  );
}

export default RecipeCard;
