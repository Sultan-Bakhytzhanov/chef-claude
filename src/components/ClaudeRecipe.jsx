import { motion } from 'framer-motion';

export default function ClaudeRecipe(props) {
	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<section>{props.response}</section>
		</motion.section>
	);
}
