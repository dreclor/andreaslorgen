import Link from "next/link";
import Header from "./components/Header";
import MusicPlayer from "./components/MusicPlayer";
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
        {/* Left column, top: name, photo, status, contact */}
        <section className="col-left-top">
          <h1 className="profile-name">Andreas Lorgen</h1>
          <div className="photo-row">
            <div className="photo" aria-label="Photo placeholder">
              <span>photo</span>
              <small>[placeholder]</small>
            </div>
            <div className="photo-side">
              <p className="status">
                &ldquo;Writing things down so I can find out if I believe them.&rdquo;
                <br />
                <span className="ph">[status line placeholder]</span>
              </p>
              <p>
                Online Now!
                <span className="online-dot" aria-hidden />
              </p>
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
            <h2 className="box-head blue">Contacting Andreas</h2>
            <div className="contact-grid">
              <a href="mailto:aclorgen@gmail.com">
                <span className="ico">✉</span> Send Message
              </a>
              <a href="https://www.linkedin.com/in/andreascannonlorgen" target="_blank" rel="noreferrer">
                <span className="ico">+</span> Add on LinkedIn
              </a>
              <a href="https://www.instagram.com/heyitsandreas" target="_blank" rel="noreferrer">
                <span className="ico">★</span> Follow on Instagram
              </a>
              <a href="#essays">
                <span className="ico">¶</span> Read His Essays
              </a>
            </div>
          </div>

          <div className="box url-box">
            <b>Andreas&apos;s URL:</b>
            <br />
            http://andreaslorgen.com/
          </div>
        </section>

        {/* Right column: network banner, essays, blurbs */}
        <section className="col-right">
          <div className="box network">
            <b>Andreas is in your extended network</b>
          </div>

          <div className="box essays" id="essays">
            <h2 className="box-head orange">Andreas&apos;s Latest Essays</h2>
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
            <p className="essays-foot">[View All Essays] &middot; {essays.length} posted</p>
          </div>

          <div className="box blurbs" id="philosophy">
            <h2 className="box-head orange">Andreas&apos;s Blurbs</h2>
            <h3>My Philosophy:</h3>
            <p className="ph">
              [Placeholder: a short statement of what Andreas believes and how he
              thinks. Two or three plain sentences. Something like what he&apos;d
              say if a stranger asked what he&apos;s trying to do and why.]
            </p>
            <p className="ph">
              [Placeholder: a second paragraph, optional. The principle he comes
              back to most, said once, without decoration.]
            </p>
          </div>
        </section>

        {/* Left column, bottom: music, favorites */}
        <section className="col-left-bottom">
          <div className="box music" id="music">
            <h2 className="box-head blue">Andreas&apos;s Music</h2>
            <MusicPlayer />
            <p className="ph music-note">
              [Placeholder: a line about the music he makes, and a link to where
              it lives.]
            </p>
          </div>

          <div className="box interests" id="favorites">
            <h2 className="box-head blue">Andreas&apos;s Favorites</h2>
            <table>
              <tbody>
                <tr>
                  <th>Books</th>
                  <td className="ph">[book], [book], [book], [book]</td>
                </tr>
                <tr>
                  <th>Movies</th>
                  <td className="ph">[movie], [movie], [movie], [movie]</td>
                </tr>
                <tr>
                  <th>Apps</th>
                  <td className="ph">[app], [app], [app], [app]</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a href="mailto:aclorgen@gmail.com">Contact</a> |{" "}
        <a href="https://www.linkedin.com/in/andreascannonlorgen">LinkedIn</a> |{" "}
        <a href="https://www.instagram.com/heyitsandreas">Instagram</a>
        <br />© 2026 andreaslorgen.com
      </footer>
    </>
  );
}
