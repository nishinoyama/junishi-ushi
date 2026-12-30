import { useState } from "react";
import rimmoDark from "./assets/rimmo.png";
import rimmoLight from "./assets/rimmo-light.webp";
import "./App.css";

const profiles = [
	{ name: "GitHub", url: "https://github.com/nishinoyama" },
	{ name: "AtCoder", url: "https://atcoder.jp/users/nishinoyama" },
	{ name: "X", url: "https://x.com/nishinoyama0312" },
	{ name: "YouTube", url: "https://www.youtube.com/@nishinoyama0264" },
	{ name: "note", url: "https://note.com/nishinoyama0312" },
	{ name: "pixiv", url: "https://www.pixiv.net/users/116043614" },
];

const nextCollatz = (n: number) => (n % 2 === 0 ? n / 2 : 3 * n + 1);

function App() {
	const [count, setCount] = useState(27);

	return (
		<main className="portfolio">
			<div className="hero">
				<div className="identity">
					<h1>nishinoyama</h1>
					<nav aria-label="Profiles">
						<ul className="profiles">
							{profiles.map(({ name, url }) => (
								<li key={name}>
									<a href={url} target="_blank" rel="noopener noreferrer">
										{name}
										<span aria-hidden="true">↗</span>
									</a>
								</li>
							))}
						</ul>
					</nav>
				</div>
				<picture className="portrait">
					<source media="(prefers-color-scheme: dark)" srcSet={rimmoDark} />
					<img src={rimmoLight} width={1474} height={1024} alt="" />
				</picture>
			</div>
			<button
				type="button"
				className="collatz"
				aria-label={`Collatz: ${count}`}
				onClick={() => setCount(nextCollatz)}
			>
				{count}
			</button>
		</main>
	);
}

export default App;
