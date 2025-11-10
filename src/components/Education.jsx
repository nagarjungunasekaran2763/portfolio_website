/** @format */

import React from "react";

const Education = () => {
	return (
		<section
			id="education"
			className="py-5"
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #a8edea, #fed6e3)",
				color: "#1a2a44",
			}}
		>
			<div className="container">
				<h1
					className="text-center mb-5 fw-bold"
					style={{ color: "#0b1e33", letterSpacing: "1px" }}
				>
					Education
				</h1>

				{/* College */}
				<div
					className="card mb-4 border-0 shadow p-4"
					style={{
						borderRadius: "12px",
						background: "rgba(255, 255, 255, 0.85)",
						backdropFilter: "blur(6px)",
					}}
				>
					<h3 className="fw-bold text-primary mb-2">
						EASA College of Engineering and Technology, Coimbatore
					</h3>
					<h5 className="text-secondary mb-1">
						<span className="fw-semibold">Degree:</span> B.Tech – Artificial
						Intelligence and Data Science
					</h5>
					<h6 className="fw-semibold mt-2 text-success">CGPA: 7.86</h6>
				</div>

				{/* HSC */}
				<div
					className="card mb-4 border-0 shadow p-4"
					style={{
						borderRadius: "12px",
						background: "rgba(255, 255, 255, 0.85)",
						backdropFilter: "blur(6px)",
					}}
				>
					<h3 className="fw-bold text-primary mb-2">Higher Secondary School</h3>
					<h5 className="text-secondary mb-1">
						Sri Kanniga Parameshwari Higher Secondary School, Kombai
					</h5>
					<h6 className="fw-semibold mt-2 text-success">Percentage: 63%</h6>
				</div>

				{/* SSLC */}
				<div
					className="card mb-4 border-0 shadow p-4"
					style={{
						borderRadius: "12px",
						background: "rgba(255, 255, 255, 0.85)",
						backdropFilter: "blur(6px)",
					}}
				>
					<h3 className="fw-bold text-primary mb-2">
						Secondary School Leaving Certificate
					</h3>
					<h5 className="text-secondary mb-1">
						St. Aloysius Higher Secondary School, Royappanpatty
					</h5>
					<h6 className="fw-semibold mt-2 text-success">Percentage: 81%</h6>
				</div>
			</div>
		</section>
	);
};

export default Education;
