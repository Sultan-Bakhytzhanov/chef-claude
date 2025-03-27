import Anthropic from '@anthropic-ai/sdk';
console.log('API Key:', import.meta.env.VITE_ANTHROPIC_API_KEY);

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page. Write in the same language that was used by the user
`;

const anthropic = new Anthropic({
	apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
	dangerouslyAllowBrowser: true,
});

export default async function getRecipeFromChefClaude(ingredientsArr) {
	const res = await anthropic.messages.create({
		model: 'claude-3-7-sonnet-20250219',
		max_tokens: 300,
		messages: [
			{
				role: 'user',
				content: 'Hello, Claude',
			},
		],
	});
	console.log('Output: ', res);
}
