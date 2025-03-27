export default function Form(props) {
	function addIngredient(formData) {
		const newIngredient = formData.get('ingredient');
		props.setIngredients(prevIngredient => [...prevIngredient, newIngredient]);
	}
	return (
		<form action={addIngredient}>
			<input
				type='text'
				placeholder='e.g. oregano'
				aria-label='Add ingredient'
				name='ingredient'
			/>
			<button>Add ingredient</button>
		</form>
	);
}
