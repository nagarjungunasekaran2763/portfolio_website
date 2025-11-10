/** @format */

import React from "react";

const Contact = () => {
	return (
		<section
			id="contact"
			className="py-5 d-flex align-items-center"
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #a8edea, #fed6e3)",
				color: "#1a2a44",
			}}
		>
			<div className="container text-center">
				<h1
					className="fw-bold mb-3"
					style={{ color: "#0b1e33", letterSpacing: "1px" }}
				>
					Contact Me
				</h1>
				<p
					className="mb-5"
					style={{ color: "#42526E", fontSize: "1.1rem", fontWeight: "500" }}
				>
					Let’s connect and discuss exciting opportunities or collaborations.
				</p>

				<div className="row justify-content-center">
					<div className="col-md-7 col-lg-6">
						<div
							className="card border-0 shadow-lg p-5"
							style={{
								borderRadius: "16px",
								background: "rgba(255, 255, 255, 0.9)",
								backdropFilter: "blur(8px)",
								boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
							}}
						>
							<h3
								className="fw-bold mb-3"
								style={{ color: "#0b1e33", fontSize: "1.5rem" }}
							>
								NAGARJUN G
							</h3>

							<div className="text-start ms-3">
								<p className="text-dark mb-2">
									<i className="bi bi-telephone-fill text-primary me-2"></i>
									<strong>Phone:</strong>{" "}
									<span className="text-secondary">9080586829</span>
								</p>

								<p className="text-dark mb-2">
									<i className="bi bi-envelope-fill text-primary me-2"></i>
									<strong>Email:</strong>{" "}
									<a
										href="mailto:arjunguna2003@gmail.com"
										className="text-decoration-none text-primary fw-semibold"
									>
										arjunguna2003@gmail.com
									</a>
								</p>

								<p className="text-dark mb-2">
									<i className="bi bi-github text-dark me-2"></i>
									<strong>GitHub:</strong>{" "}
									<a
										href="https://github.com/nagarjungunasekaran2763"
										target="_blank"
										rel="noopener noreferrer"
										className="text-decoration-none text-primary fw-semibold"
									>
										github.com/nagarjungunasekaran2763
									</a>
								</p>

								<p className="text-dark mb-3">
									<i className="bi bi-linkedin text-primary me-2"></i>
									<strong>LinkedIn:</strong>{" "}
									<a
										href="https://www.linkedin.com/in/arjunguna2003"
										target="_blank"
										rel="noopener noreferrer"
										className="text-decoration-none text-primary fw-semibold"
									>
										linkedin.com/in/arjunguna2003
									</a>
								</p>
							</div>

							<hr className="my-4" />

							<p
								className="text-secondary"
								style={{
									fontStyle: "italic",
									fontSize: "1rem",
								}}
							>
								I’m always open to learning new technologies and collaborating
								on innovative projects.
							</p>

							<a
								href="mailto:arjunguna2003@gmail.com"
								className="btn btn-primary px-4 mt-3 fw-semibold shadow-sm"
								style={{
									borderRadius: "30px",
									background: "#002B5B",
									border: "none",
								}}
							>
								Send Message
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
