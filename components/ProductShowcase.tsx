import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { TextMask } from "@/animations";
import { productImage, pyramid, tube } from "@/public";
import { useRef } from "react";

export default function ProductShowcase() {
	const container = useRef(null);

	const { scrollYProgress } = useScroll({
		target: container,
		offset: ["start end", "end start"],
	});
	const cq = useTransform(scrollYProgress, [0, 1], [0, 200]);
	const mq = useTransform(scrollYProgress, [0, 1], [0, -200]);
	const phares1 = ["Revolutionary Analytics", "Meet Intelligent Insights"];
	const phares2 = [
		"Harness the power of advanced machine learning",
		"to unlock hidden patterns in your data and make",
		"informed decisions that drive exponential growth.",
	];
	const phares3 = [
		"Harness the power of advanced machine learning to unlock hidden patterns in your data and make informed decisions that drive exponential growth.",
	];
	return (
		<div className="w-full padding-x py-16 bg-gradient-to-b from-white via-purple-50/30 to-[#d2dcff] relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-purple-100/30 to-pink-100/30"></div>
			<div className="w-full flex flex-col gap-10 relative z-10">
				<div className="w-full flex items-center flex-col gap-3">
					{/* <motion.div
						initial={{ opacity: 0, scale: 0 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{
							duration: 1,
							type: "spring",
						}}
						viewport={{ once: true }}>
						<button className="w-fit py-2 px-4 rounded-full border border-[#2222221A] text-black font-dmSans text-sm font-medium leading-tight tracking-[-0.02188rem] bg-gradient-to-r from-purple-100 to-blue-100 hover:shadow-lg transition-all duration-300">
							🔮 Advanced Intelligence Platform
						</button>
					</motion.div> */}
					<div>
						<h1 className="heading text-center font-bold leading-tight tracking-[-2.7px] bg-gradient-to-b from-black to-[#001E7F] bg-clip-text">
							<TextMask>{phares1}</TextMask>
						</h1>
					</div>
					<div>
						<h1 className="text-[#010D3E] font-dmSans paragraph font-normal leading-tight text-center block xm:hidden sm:hidden">
							<TextMask>{phares2}</TextMask>
						</h1>
						<h1 className="text-[#010D3E] font-dmSans paragraph font-normal leading-tight text-center hidden xm:block sm:block">
							<TextMask>{phares3}</TextMask>
						</h1>
					</div>
				</div>
				<div
					className="relative"
					ref={container}>
					<motion.div
						initial={{ opacity: 0, scale: 0.5, rotateY: -15 }}
						whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
						transition={{
							duration: 1.2,
							type: "spring",
							stiffness: 100,
						}}
						viewport={{ once: true }}
						className="w-full flex items-center justify-center relative">
						<div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 via-blue-400/20 to-pink-400/20 rounded-3xl blur-2xl"></div>
						<div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-4 shadow-2xl border border-white/20">
							<Image
								src={productImage}
								alt="productImage"
								className="w-full h-full object-cover rounded-2xl shadow-lg"
							/>
						</div>
					</motion.div>
					<motion.div
						initial={{ opacity: 0, scale: 0 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{
							duration: 1,
							type: "spring",
						}}
						viewport={{ once: true }}
						className="absolute -left-40 bottom-0 xm:hidden sm:hidden"
						style={{ y: mq }}>
						<Image
							src={tube}
							alt="tube-hero-img"
							width={250}
							height={250}
						/>
					</motion.div>
					<motion.div
						initial={{ opacity: 0, scale: 0 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{
							duration: 1,
							type: "spring",
						}}
						viewport={{ once: true }}
						style={{ y: cq }}
						className="absolute -right-32 -top-20 xm:hidden sm:hidden">
						<Image
							src={pyramid}
							alt="pyramid-hero-img"
							width={250}
							height={250}
						/>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
