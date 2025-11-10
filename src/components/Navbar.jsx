/** @format */

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
	return (
		<nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
			<div className="container">
				{/* Logo */}
				<a className="navbar-brand fw-bold fs-4 text-primary" href="#">
					Nagarjun<span className="text-dark"> Portfolio</span>
				</a>

				{/* Toggler button for mobile */}
				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
					aria-controls="navbarNav"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				{/* Navbar Links */}
				<div
					className="collapse navbar-collapse justify-content-end"
					id="navbarNav"
				>
					<ul className="navbar-nav">
						<li className="nav-item">
							<a className="nav-link active text-dark fw-semibold" href="#">
								Home
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link text-dark fw-semibold" href="#skills">
								Skills
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link text-dark fw-semibold" href="#projects">
								Projects
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link text-dark fw-semibold" href="#education">
								Education
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link text-dark fw-semibold" href="#contact">
								Contact
							</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
