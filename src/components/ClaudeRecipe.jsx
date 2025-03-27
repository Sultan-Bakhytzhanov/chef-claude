import { motion } from 'framer-motion';
import Markdown from 'react-markdown';

export default function ClaudeRecipe(props) {
	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<section className='suggested-recipe-container' aria-live='polite'>
				<h2>Chef Claude Recommends: </h2>
				<Markdown>{props.recipe}</Markdown>
			</section>
		</motion.section>
	);
}
