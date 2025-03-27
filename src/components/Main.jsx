import { useState } from 'react';
import ClaudeRecipe from './ClaudeRecipe';
import IngredientsList from './IngredientsList';
import Form from './Form';
import getRecipeFromChefClaude from '../ai';

export default function Main() {
	const [ingredients, setIngredients] = useState([
		'lamb',
		'water',
		'salt',
		'black pepper',
		'tomatoes',
		'rice',
	]);
	const [recipe, setRecipe] = useState('');

	/*
	 	'lamb',
		'water',
		'salt',
		'black pepper',
		'tomatoes',
		'rice',
	*/

	async function getRecipe() {
		const recipeMarkDown = await getRecipeFromChefClaude(ingredients);
		setRecipe(recipeMarkDown);
	}

	return (
		<main>
			<Form setIngredients={setIngredients} />
			{ingredients.length ? (
				<IngredientsList ingredients={ingredients} getRecipe={getRecipe} />
			) : null}
			{recipe ? <ClaudeRecipe recipe={recipe} /> : null}
		</main>
	);
}
