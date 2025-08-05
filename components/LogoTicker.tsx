import Image from "next/image";
import LogoMarquee from "./LogoMarquee";
import { logoMarqueeItems } from "@/constants";

export default function LogoTicker() {
	return (
		<div className="w-full bg-gradient-to-r from-white via-purple-50/30 to-white relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-purple-50/20 to-pink-50/20"></div>
			<div className="w-full flex flex-col items-center relative z-10">
				<div className="w-full [mask-image:linear-gradient(to_left,transparent,black_25%,black_75%,transparent)]">
					<LogoMarquee baseVelocity={1.5}>
						{logoMarqueeItems.map((item) => (
							<div
								className={`w-[200px] flex ${item.id == 6 && "mr-14"} hover:scale-110 transition-transform duration-300`}
								key={item.id}>
								<Image
									src={item.src}
									alt="Company logo"
									className="w-full grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
								/>
							</div>
						))}
					</LogoMarquee>
				</div>
			</div>
		</div>
	);
}
