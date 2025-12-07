import { useState, useEffect, useRef } from 'react';
import ClaudeRecipe from './ClaudeRecipe';
import IngredientsList from './IngredientsList';
import Form from './Form';
import getRecipeFromChefClaude from '../ai';

/*
	 'lamb',
	'water',
	'salt',
	'black pepper',
	'tomatoes',
	'rice',
*/
export default function Main() {
	const [ingredients, setIngredients] = useState([]);
	const [recipe, setRecipe] = useState('');
	const recipeSection = useRef(null);

	useEffect(() => {
		if (recipe && recipeSection.current) {
			recipeSection.current.scrollIntoView();
		}
	}, [recipe]);

	async function getRecipe() {
		const recipeMarkDown = await getRecipeFromChefClaude(ingredients);
		setRecipe(recipeMarkDown);
	}

	return (
		<main>
			<Form setIngredients={setIngredients} />
			{ingredients.length ? (
				<IngredientsList
					ref={recipeSection}
					ingredients={ingredients}
					getRecipe={getRecipe}
				/>
			) : null}
			{recipe ? <ClaudeRecipe recipe={recipe} /> : null}
		</main>
	);
}
