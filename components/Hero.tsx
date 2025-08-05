import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button, Heading, Navbar } from "@/components";
import { imageAnimation, textAnimation } from "@/motion";
import { ArrowRight, cog, cylinder, noodle } from "@/public";
import { useRef } from "react";

export default function Hero() {
	const container = useRef(null);

	const { scrollYProgress } = useScroll({
		target: container,
		offset: ["start end", "end start"],
	});
	const cq = useTransform(scrollYProgress, [0, 1], [0, 200]);
	const mq = useTransform(scrollYProgress, [0, 1], [0, -200]);

	const phares1 = ["Transform Your ", "Workflow Today"];
	const phares2 = [
		"Experience the future of productivity with our revolutionary platform that seamlessly integrates AI-powered insights, real-time collaboration, and intelligent automation to supercharge your team's potential.",
	];
	return (
		<div
			ref={container}
			className="w-full h-screen xm:min-h-screen sm:min-h-screen bg-[radial-gradient(ellipse_200%_100%_at_bottom_left,#6366f1,#a855f7,#ec4899,#EAEEFE_80%)] relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
			<div className="absolute inset-0 opacity-20" style={{
				backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
				backgroundSize: "20px 20px"
			}}></div>
			<Navbar />
			<div className="w-full padding-x h-full items-center flex gap-4 justify-between overflow-hidden xm:flex-col sm:flex-col xm:pt-20 sm:pt-20">
				<div className="w-1/2 xm:w-full sm:w-full flex flex-col gap-6 xm:gap-4 sm:gap-4 relative xm:flex-col sm:flex-col">
					<div className="overflow-hidden">
						<motion.button
							className="w-fit py-2 px-3 rounded-full border border-[#2222221A] text-black font-dmSans text-sm font-medium leading-tight tracking-[-0.02188rem] bg-white/90 backdrop-blur-sm"
							variants={textAnimation}
							initial="initial"
							whileInView="enter"
							viewport={{ once: true }}>
							🚀 Introducing AI-Powered Workflows
						</motion.button>
					</div>
					<div>
						<Heading
							classname="heading font-bold"
							title={phares1}
						/>
					</div>
					<div>
						<Heading
							classname="paragraph font-normal "
							title={phares2}
						/>
					</div>
					<div className="overflow-hidden">
						<motion.div
							className="flex gap-4 items-center"
							variants={textAnimation}
							initial="initial"
							whileInView="enter"
							viewport={{ once: true }}>
							<Button
								className="text-white bg-gradient-to-r from-purple-600 to-blue-600 py-3 px-6 hover:shadow-lg transition-all duration-300 hover:scale-105"
								title="Start Free Trial"
							/>
							<div className="flex items-center gap-2">
								<Button
									className="text-black"
									title="Watch Demo"
								/>
								<Image
									src={ArrowRight}
									alt="ArrowRight"
									width={20}
									height={20}
									className="text-black"
								/>
							</div>
						</motion.div>
					</div>
				</div>
				<div className="w-1/2 xm:w-full sm:w-full h-full relative items-center justify-center flex">
					<motion.div
						animate={{ 
							y: [-30, 30],
							rotate: [0, 360],
							scale: [1, 1.05, 1]
						}}
						transition={{
							y: {
								duration: 2,
								repeat: Infinity,
								repeatType: "mirror",
								ease: "easeInOut",
							},
							rotate: {
								duration: 20,
								repeat: Infinity,
								ease: "linear",
							},
							scale: {
								duration: 4,
								repeat: Infinity,
								repeatType: "mirror",
								ease: "easeInOut",
							}
						}}
						className="w-full flex items-center justify-center relative">
						<div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
						<Image
							src={cog}
							alt="cog-hero-img"
							width={800}
							height={400}
							className="w-[70%] xm:w-full sm:w-full h-auto object-cover relative z-10 filter drop-shadow-2xl"
						/>
					</motion.div>
					<motion.div
						className="absolute -right-16 bottom-10 rotate-[30deg] xm:hidden sm:hidden"
						variants={imageAnimation}
						initial="initial"
						whileInView="enter"
						viewport={{ once: true }}
						style={{ y: mq }}>
						<Image
							src={noodle}
							alt="noodle-hero-img"
							width={200}
							height={200}
						/>
					</motion.div>
					<motion.div
						className="absolute -left-20 top-20 xm:hidden sm:hidden"
						variants={imageAnimation}
						initial="initial"
						whileInView="enter"
						viewport={{ once: true }}
						style={{ y: cq }}>
						<Image
							src={cylinder}
							alt="cylinder-hero-img"
							width={200}
							height={200}
						/>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
