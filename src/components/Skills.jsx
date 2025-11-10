/** @format */
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import htmlImg from "../assets/HTML.png";
import cssImg from "../assets/CSS.png";
import bootstrapImg from "../assets/BOOTSTRAP.png";
import jsImg from "../assets/JS.png";
import reactImg from "../assets/REACT.png";
import "./Skills.css";

const Skills = () => {
	return (
		<section
			id="skills"
			className="py-5 text-center"
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #a8edea, #fed6e3)",
				color: "#002B5B",
			}}
		>
			<div className="container">
				<h2
					className="fw-bold mb-4"
					style={{
						fontSize: "2.5rem",
						letterSpacing: "1px",
						color: "#0a2342",
					}}
				>
					Skills & Technologies
				</h2>

				<p
					className="text-secondary mx-auto mb-5"
					style={{ maxWidth: "680px", fontSize: "18px" }}
				>
					I focus on crafting seamless, modern user interfaces using these
					essential frontend technologies. Every skill here shapes my passion
					for delivering fast and visually captivating web applications.
				</p>

				{/* Skills Images Section */}
				<div className="skills-slider mx-auto" style={{ maxWidth: "1000px" }}>
					<div className="slide-track d-flex justify-content-center align-items-center">
						<img src={htmlImg} alt="HTML" className="skill-logo mx-4" />
						<img src={cssImg} alt="CSS" className="skill-logo mx-4" />
						<img
							src={bootstrapImg}
							alt="Bootstrap"
							className="skill-logo mx-4"
						/>
						<img src={jsImg} alt="JavaScript" className="skill-logo mx-4" />
						<img src={reactImg} alt="React" className="skill-logo mx-4" />

						{/* Duplicate for infinite scroll */}
						<img src={htmlImg} alt="HTML" className="skill-logo mx-4" />
						<img src={cssImg} alt="CSS" className="skill-logo mx-4" />
						<img
							src={bootstrapImg}
							alt="Bootstrap"
							className="skill-logo mx-4"
						/>
						<img src={jsImg} alt="JavaScript" className="skill-logo mx-4" />
						<img src={reactImg} alt="React" className="skill-logo mx-4" />
					</div>
				</div>
			</div>
		</section>
	);
};

export default Skills;
