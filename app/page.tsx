import SignupForm from "@/components/SignupForm";

export default function Home() {
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <div className="brand">
            <span className="dot" />
            JOCK
          </div>
          <nav className="navlinks">
            <a href="#deck">The Deck</a>
            <a href="#earn">Affiliates</a>
            <a href="#dealers">Dealers</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a
            href="#earn"
            className="btn btn-primary"
            style={{ padding: "9px 18px", fontSize: "13px" }}
          >
            Start earning
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <svg
          className="topo"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g fill="none" stroke="#2F4A36" strokeWidth="1.4">
            <path d="M-50 120 C 250 60, 450 200, 700 120 S 1100 40, 1300 140" />
            <path d="M-50 190 C 250 130, 450 270, 700 190 S 1100 110, 1300 210" />
            <path d="M-50 270 C 250 210, 450 350, 700 270 S 1100 190, 1300 290" />
            <path d="M-50 360 C 250 300, 450 440, 700 360 S 1100 280, 1300 380" />
            <path d="M-50 460 C 250 400, 450 540, 700 460 S 1100 380, 1300 480" />
            <path d="M-50 570 C 250 510, 450 650, 700 570 S 1100 490, 1300 590" />
          </g>
        </svg>
        <div className="wrap">
          <span className="kick mono">Trail-rated · pond-approved</span>
          <h1>
            Every duck
            <br />
            deserves a <span className="swim">dock</span>.
          </h1>
          <p className="tag">
            JOCK is the rugged little deck your ducks climb onto, lounge on, and
            own. A Jeep dock — for ducks.
          </p>
          <div className="cta-row">
            <a href="#deck" className="btn btn-primary">
              See the deck
            </a>
            <a href="#earn" className="btn btn-ghost">
              Sell it &amp; earn
            </a>
          </div>
          <div className="ducks">
            <span>
              <b>◷</b> Sets up in minutes
            </span>
            <span>
              <b>≋</b> Floats or fixes in place
            </span>
            <span>
              <b>☀</b> All-weather build
            </span>
          </div>
        </div>
      </section>

      {/* THE DECK */}
      <section id="deck">
        <div className="wrap">
          <div className="sec-head">
            <span className="idx mono">01 / the deck</span>
            <h2>
              Built like a trail rig.
              <br />
              Sized for a duck.
            </h2>
          </div>
          <div className="feat">
            <div className="cell">
              <div className="num">A — GRIP</div>
              <h3>Webbed-foot traction</h3>
              <p>
                A textured surface ducks can waddle up wet without the comedy
                slip. No slick edges, no faceplants.
              </p>
            </div>
            <div className="cell">
              <div className="num">B — FLOAT</div>
              <h3>Pond or pool ready</h3>
              <p>
                Tethers in place or floats free. Stable enough that a duck can
                nap on it mid-water without a tip.
              </p>
            </div>
            <div className="cell">
              <div className="num">C — HAUL</div>
              <h3>Grab-and-go frame</h3>
              <p>
                Light enough to carry one-handed, tough enough to leave out all
                season. Made for the backyard expedition.
              </p>
            </div>
            <div className="cell">
              <div className="num">D — FLOCK</div>
              <h3>Holds the crew</h3>
              <p>
                Room for one diva duck or the whole noisy committee. Link
                multiple decks for a proper duck marina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="programs" id="earn">
        <div className="wrap">
          <div className="sec-head">
            <span className="idx mono">02 / earn with jock</span>
            <h2>
              Two ways to get paid
              <br />
              for selling decks.
            </h2>
          </div>
          <div className="pgrid">
            {/* Affiliate card */}
            <div className="card">
              <div className="label">For anyone</div>
              <h3>Affiliate program</h3>
              <p className="lede">
                Got an audience, a flock of friends, or a pond-life following?
                Share your link, earn on every deck it sells.
              </p>
              <ul className="steps">
                <li>
                  <span className="s">1</span>
                  <span>Sign up and get your own tracking link &amp; code.</span>
                </li>
                <li>
                  <span className="s">2</span>
                  <span>
                    Share it — socials, blog, group chat, the duck forum.
                  </span>
                </li>
                <li>
                  <span className="s">3</span>
                  <span>
                    Someone buys through it, you get a cut. Paid monthly.
                  </span>
                </li>
              </ul>
              <div className="rate">
                <b>15%</b>
                <small>
                  commission per sale
                </small>
              </div>
              <SignupForm kind="affiliate" />
            </div>

            {/* Dealer rep card */}
            <div className="card" id="dealers">
              <div className="label">For dealers &amp; reps</div>
              <h3>Dealer rep program</h3>
              <p className="lede">
                Sell JOCK through your store and reward the reps moving units.
                Wholesale pricing plus per-rep bonuses.
              </p>
              <ul className="steps">
                <li>
                  <span className="s">1</span>
                  <span>Your dealership stocks JOCK at wholesale.</span>
                </li>
                <li>
                  <span className="s">2</span>
                  <span>
                    Each rep gets a code so their sales are tracked.
                  </span>
                </li>
                <li>
                  <span className="s">3</span>
                  <span>
                    Reps earn a per-unit bonus; volume tiers bump it up.
                  </span>
                </li>
              </ul>
              <div className="rate">
                <b>$$/unit</b>
                <small>
                  set rep bonuses + volume tiers to fit your margins
                </small>
              </div>
              <SignupForm kind="dealer" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq">
        <div className="wrap">
          <div className="sec-head">
            <span className="idx mono">03 / questions</span>
            <h2>
              The fine print,
              <br />
              minus the fine.
            </h2>
          </div>
          <details open>
            <summary>How do commissions actually get tracked?</summary>
            <p>
              Each affiliate and rep gets a unique link or code. When a sale
              comes through it, the system attributes it to you and tallies your
              commission.
            </p>
          </details>
          <details>
            <summary>When do affiliates get paid?</summary>
            <p>
              Monthly, once a payout minimum is hit, after any return window
              closes. You set the exact schedule and minimum when your program
              launches.
            </p>
          </details>
          <details>
            <summary>
              What&apos;s the difference between an affiliate and a dealer rep?
            </summary>
            <p>
              Affiliates promote and earn a percentage on sales through their
              link — no inventory. Dealer reps work at a store that stocks JOCK
              at wholesale and earn a per-unit bonus on what they personally
              sell.
            </p>
          </details>
          <details>
            <summary>Is JOCK actually a Jeep accessory?</summary>
            <p>
              &quot;Jeep dock&quot; is the vibe, not the spec — it&apos;s a
              rugged, trail-tough deck for ducks.
            </p>
          </details>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div>
            <div className="fbrand">JOCK</div>
            <small>a jeep dock · for ducks · est. 2026</small>
          </div>
          <p className="note">
            Placeholder copy and example rates — swap in your real specs,
            pricing, and program terms before launch.
          </p>
        </div>
      </footer>
    </>
  );
}
