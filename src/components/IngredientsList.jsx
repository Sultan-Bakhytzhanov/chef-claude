import { motion } from 'framer-motion';

export default function IngredientsList(props) {
	const ingredientsList = props.ingredients.map(ingredient => (
		<li key={ingredient}>{ingredient}</li>
	));

	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<h2>Ingredients on hand:</h2>
			<ul className='ingredients-list' aria-live='polite'>
				{ingredientsList}
			</ul>
			{props.ingredients.length > 3 ? (
				<motion.section
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
				>
					<div className='get-recipe-container'>
						<div ref={props.ref}>
							<h3>Ready for a recipe?</h3>
							<p>Generate a recipe from your list of ingredients.</p>
						</div>
						<button onClick={props.getRecipe}>Get a recipe</button>
					</div>
				</motion.section>
			) : null}
		</motion.section>
	);
}
