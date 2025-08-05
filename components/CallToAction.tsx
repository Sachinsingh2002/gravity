import Image from "next/image";
import { motion } from "framer-motion";
import { Button, Heading } from "@/components";
import { ArrowRight, spring, star } from "@/public";
import { imageAnimation, textAnimation } from "@/motion";

export default function CallToAction() {
	const phares1 = ["Ready to get started?"];
	const phares2 = [
		"Join thousands of forward-thinking teams who have",
		"revolutionized their workflow. Start your journey",
		"to unprecedented productivity today.",
	];
	const phares3 = [
		"Join thousands of forward-thinking teams who have revolutionized their workflow. Start your journey to unprecedented productivity today.",
	];
	return (
		<div className="w-full padding-x py-16 relative bg-gradient-to-b from-purple-50 via-blue-50 to-[#d2dcff] overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 via-blue-100/30 to-pink-100/30"></div>
			<div className="absolute inset-0 opacity-20" style={{
				backgroundImage: "radial-gradient(circle at 1px 1px, rgba(99,102,241,0.4) 1px, transparent 0)",
				backgroundSize: "30px 30px"
			}}></div>
			<div className="w-full flex items-center gap-5 relative z-10">
				<motion.div
					variants={imageAnimation}
					initial="initial"
					whileInView="enter"
					viewport={{ once: true }}
					className="xm:hidden sm:hidden">
					<Image
						src={star}
						alt="star-hero-img"
						width={400}
						height={400}
					/>
				</motion.div>
				<div className="w-full flex items-center flex-col gap-3">
					<div>
						<Heading
							classname="heading font-bold xm:text-center sm:text-center"
							title={phares1}
						/>
					</div>
					<div>
						<Heading
							classname="paragraph font-normal text-center block xm:hidden sm:hidden"
							title={phares2}
						/>
						<Heading
							classname="paragraph font-normal text-center hidden xm:block sm:block"
							title={phares3}
						/>
					</div>
					<motion.div
						variants={textAnimation}
						initial="initial"
						whileInView="enter"
						viewport={{ once: true }}
						className="flex gap-4 items-center mt-6 overflow-hidden">
						<Button
							className="text-white bg-gradient-to-r from-purple-600 to-blue-600 py-3 px-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
							title="Start Your Journey"
						/>
						<div className="flex items-center gap-2">
							<Button
								className="text-purple-700 hover:text-purple-900 transition-colors duration-300"
								title="Schedule Demo"
							/>
							<Image
								src={ArrowRight}
								alt="ArrowRight"
								width={20}
								height={20}
								className="text-purple-700"
							/>
						</div>
					</motion.div>
				</div>
				<motion.div
					className="xm:hidden sm:hidden"
					variants={imageAnimation}
					initial="initial"
					whileInView="enter"
					viewport={{ once: true }}>
					<Image
						src={spring}
						alt="spring-hero-img"
						width={400}
						height={400}
					/>
				</motion.div>
			</div>
		</div>
	);
}
