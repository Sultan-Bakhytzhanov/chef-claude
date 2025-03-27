import { useState } from 'react';
import ClaudeRecipe from './ClaudeRecipe';
import IngredientsList from './IngredientsList';
import Form from './Form';
import getRecipeFromChefClaude from '../ai';

export default function Main() {
	const [ingredients, setIngredients] = useState([
		'pasta',
		'chicken',
		'tomatoes',
		'mustard',
	]);
	const [recipeShown, setRecipeShown] = useState(false);

	async function getRecipe() {
		const recipeMarkDown = await getRecipeFromChefClaude(ingredients);
		console.log(recipeMarkDown);
	}

	return (
		<main>
			<Form setIngredients={setIngredients} />
			{ingredients.length ? (
				<IngredientsList
					ingredients={ingredients}
					setRecipeShown={setRecipeShown}
					getRecipe={getRecipe}
				/>
			) : null}
			{recipeShown ? <ClaudeRecipe /> : null}
		</main>
	);
}
