import Link from "next/link";
import Header from "./components/Header";
import MusicPlayer from "./components/MusicPlayer";
import CoverGrid, { type Cover } from "./components/CoverGrid";

const books: Cover[] = [
  { title: "The Name of the Wind", by: "Patrick Rothfuss", src: "/covers/name-of-the-wind.jpg" },
  { title: "Never Let Me Go", by: "Kazuo Ishiguro", src: "/covers/never-let-me-go.jpg" },
  { title: "An Abundance of Katherines", by: "John Green", src: "/covers/an-abundance-of-katherines.jpg" },
  { title: "When Breath Becomes Air", by: "Paul Kalanithi", src: "/covers/when-breath-becomes-air.jpg" },
  { title: "Children of Time", by: "Adrian Tchaikovsky", src: "/covers/children-of-time.jpg" },
  { title: "Ender's Game", by: "Orson Scott Card", src: "/covers/enders-game.jpg" },
  { title: "Beautiful Boy", by: "David Sheff", src: "/covers/beautiful-boy.jpg" },
  { title: "Legend", by: "Marie Lu", src: "/covers/legend.jpg" },
  { title: "The Martian", by: "Andy Weir", src: "/covers/the-martian.jpg" },
  { title: "A Game of Thrones", by: "George R. R. Martin", src: "/covers/a-game-of-thrones.jpg" },
];

const movies: Cover[] = [
  ["The Prestige", "the-prestige"],
  ["Hunt for the Wilderpeople", "hunt-for-the-wilderpeople"],
  ["Parasite", "parasite"],
  ["Jojo Rabbit", "jojo-rabbit"],
  ["Good Will Hunting", "good-will-hunting"],
  ["The Social Network", "the-social-network"],
  ["Memento", "memento"],
  ["Catch Me If You Can", "catch-me-if-you-can"],
  ["Eternal Sunshine of the Spotless Mind", "eternal-sunshine"],
  ["Moneyball", "moneyball"],
].map(([title, slug]) => ({ title, src: `/covers/${slug}.jpg` }));
import { formatDate, getEssays } from "@/lib/essays";

export default function Home() {
  const essays = getEssays();
  const lastLogin = new Date().toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });

  return (
    <>
      <Header />
      <main className="profile">
        {/* Left column: name, photo, status, contact */}
        <section className="col-left-top">
          <h1 className="profile-name">Andreas Lorgen</h1>
          <div className="photo-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="photo"
              src="/profile.jpg"
              alt="Andreas Lorgen"
              width={170}
              height={170}
            />
            <div className="photo-side">
              <p className="status">&ldquo;rockstar-ing&rdquo;</p>
              <p className="muted">
                Last Login:
                <br />
                {lastLogin}
              </p>
            </div>
          </div>
          <p className="view-my">
            <b>View My:</b> <Link href="#essays">Essays</Link> |{" "}
            <Link href="#music">Music</Link>
          </p>

          <div className="box contact" id="contact">
            <h2 className="box-head blue">Contact Me</h2>
            <div className="contact-grid">
              <a href="mailto:aclorgen@gmail.com">
                <span className="ico">✉</span> Send Message
              </a>
              <a href="https://www.linkedin.com/in/andreascannonlorgen" target="_blank" rel="noreferrer">
                <span className="ico">+</span> Add on LinkedIn
              </a>
              <a href="https://www.instagram.com/andreascannonlorgen" target="_blank" rel="noreferrer">
                <span className="ico">★</span> Follow on Instagram
              </a>
              <a href="#essays">
                <span className="ico">¶</span> Read My Essays
              </a>
            </div>
          </div>

        </section>

        {/* Right column: essays, music, listening */}
        <section className="col-right">

          <div className="box essays" id="essays">
            <h2 className="box-head orange">My Latest Essays</h2>
            {essays.length === 0 ? (
              <p className="essays-empty">First essay coming soon.</p>
            ) : (
              <>
                <ol className="essay-list">
                  {essays.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/${e.slug}`} className="essay-title">
                        {e.title}
                      </Link>
                      <span className="essay-date">{formatDate(e.date)}</span>
                      <Link href={`/${e.slug}`} className="essay-more">
                        (read)
                      </Link>
                    </li>
                  ))}
                </ol>
                <p className="essays-foot">
                  {essays.length} {essays.length === 1 ? "essay" : "essays"} posted
                </p>
              </>
            )}
          </div>

          <div className="box music" id="music">
            <h2 className="box-head blue">My Music</h2>
            <MusicPlayer />
          </div>
          <div className="box listening" id="listening">
            <h2 className="box-head blue">Currently listening to</h2>
            <p>
              Malcolm Todd, Dominic Fike, Steve Lacy, and your dad&apos;s favorite
              band from the 80s
            </p>
          </div>
        </section>

        {/* Full width: favorite books and movies */}
        <section className="col-full">
          <div className="box interests" id="favorites">
            <h2 className="box-head blue">My Favorite Books &amp; Movies</h2>
            <table>
              <tbody>
                <tr>
                  <th>Books</th>
                  <td>
                    <CoverGrid items={books} label="Books" />
                  </td>
                </tr>
                <tr>
                  <th>Movies</th>
                  <td>
                    <CoverGrid items={movies} label="Movies" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a href="mailto:aclorgen@gmail.com">Contact</a> |{" "}
        <a href="https://www.linkedin.com/in/andreascannonlorgen">LinkedIn</a> |{" "}
        <a href="https://www.instagram.com/andreascannonlorgen">Instagram</a>
        <br />© 2026 andreaslorgen.com
      </footer>
    </>
  );
}
