/** @format */

import React from "react";

const Projects = () => {
	const cardStyle = {
		transition: "transform 0.4s ease, box-shadow 0.4s ease",
		borderRadius: "15px",
		overflow: "hidden",
		background: "#ffffff",
	};

	const handleMouseEnter = (e) => {
		e.currentTarget.style.transform = "translateY(-8px)";
		e.currentTarget.style.boxShadow = "0 20px 35px rgba(0, 123, 255, 0.25)";
	};

	const handleMouseLeave = (e) => {
		e.currentTarget.style.transform = "translateY(0)";
		e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.1)";
	};

	return (
		<section
			id="projects"
			className="py-5 d-flex align-items-center"
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #c9d6ff, #e2e2e2)",
				color: "#0a2342",
			}}
		>
			<div className="container">
				<h1
					className="text-center mb-5 fw-bold"
					style={{ fontSize: "2.8rem", letterSpacing: "1px" }}
				>
					Projects
				</h1>

				<div className="row justify-content-center g-4">
					{/* Project 1 */}
					<div className="col-md-5">
						<div
							className="card shadow-lg h-100 border-0"
							style={cardStyle}
							onMouseEnter={handleMouseEnter}
							onMouseLeave={handleMouseLeave}
						>
							<img
								src="https://thumbs.dreamstime.com/z/people-eating-healthy-meals-wooden-table-top-view-food-delivery-people-eating-healthy-meals-wooden-table-food-delivery-160387494.jpg?ct=jpeg"
								className="card-img-top"
								alt="Gujeny Food Order App"
								style={{
									height: "220px",
									objectFit: "cover",
								}}
							/>
							<div className="card-body text-center p-4">
								<h4 className="card-title fw-bold text-primary mb-3">
									Gujeny Food Order Website
								</h4>
								<p className="text-secondary" style={{ fontSize: "15px" }}>
									A responsive food ordering platform built with React and
									Bootstrap. Provides a smooth, modern UI with real-world
									restaurant-like functionality.
								</p>
								<a
									href="https://gujeny-food-order-app.vercel.app/"
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn-outline-primary px-4 mt-2 fw-semibold"
								>
									View Project
								</a>
							</div>
						</div>
					</div>

					{/* Project 2 */}
					<div className="col-md-5">
						<div
							className="card shadow-lg h-100 border-0"
							style={cardStyle}
							onMouseEnter={handleMouseEnter}
							onMouseLeave={handleMouseLeave}
						>
							<img
								src="https://wallpapercave.com/wp/wp1945939.jpg"
								className="card-img-top"
								alt="ShowFlix"
								style={{
									height: "220px",
									objectFit: "cover",
								}}
							/>
							<div className="card-body text-center p-4">
								<h4 className="card-title fw-bold text-primary mb-3">
									ShowFlix
								</h4>
								<p className="text-secondary" style={{ fontSize: "15px" }}>
									A movie browsing platform using React & API integration. Users
									can explore trending films and TV shows. Deployed live on
									Vercel.
								</p>
								<a
									href="https://showflix-gamma.vercel.app/"
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn-outline-primary px-4 mt-2 fw-semibold"
								>
									View Project
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Projects;
