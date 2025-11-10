/** @format */

import React from "react";
import profileImg from "../assets/profile.jpg"; // make sure this exists

const Hero = () => {
	return (
		<section
			id="hero"
			className="py-5 d-flex align-items-center"
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #a8edea, #fed6e3)",
				color: "#013a63",
			}}
		>
			<div className="container">
				<div className="row align-items-center">
					{/* Left side - Text content */}
					<div className="col-lg-7 text-center text-lg-start">
						<h1 className="display-3 fw-bold mb-3" style={{ color: "#035397" }}>
							NAGARJUN G
						</h1>

						<h3 className="fw-semibold mb-4" style={{ color: "#05668D" }}>
							FRONTEND DEVELOPER
						</h3>

						<p
							className="lead mb-3"
							style={{
								color: "#1B4965",
								fontWeight: "500",
								lineHeight: "1.7",
							}}
						>
							Passionate about building beautiful, responsive, and interactive
							web interfaces using React, Bootstrap, and JavaScript. I focus on
							delivering user-friendly experiences with clean, maintainable
							code.
						</p>

						<p
							style={{
								color: "#0d3b66",
								fontSize: "1.05rem",
							}}
						>
							<strong>Objective:</strong> To secure a frontend developer
							position where I can apply my skills in modern web technologies
							and contribute to creating seamless digital experiences.
						</p>

						<a
							href="#projects"
							className="btn btn-lg mt-3"
							style={{
								backgroundColor: "#0077b6",
								color: "white",
								padding: "10px 25px",
								borderRadius: "8px",
								fontWeight: "600",
								boxShadow: "0 4px 12px rgba(0, 119, 182, 0.4)",
							}}
						>
							View My Projects
						</a>
					</div>

					{/* Right side - Profile Image */}
					<div className="col-lg-5 text-center mt-5 mt-lg-0">
						<div
							className="shadow-lg border border-3 border-light"
							style={{
								width: "340px",
								height: "420px",
								margin: "0 auto",
								borderRadius: "15px", // rectangular soft corner
								overflow: "hidden",
							}}
						>
							<img
								src={profileImg}
								alt="Nagarjun G"
								className="img-fluid"
								style={{
									width: "100%",
									height: "100%",
									objectFit: "cover",
								}}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
