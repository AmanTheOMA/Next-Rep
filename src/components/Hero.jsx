import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div
        id="carouselExampleIndicators"
        className="carousel slide"
        data-bs-ride="false"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <div className="carousel-card">
              <h5>Complete this training program if you want to ...</h5>
              <ol className="benefits-list mt-3 mb-0">
                <li>Folow a simple plan with guaranteed results</li>
                <li>Get fit, healthy, and strong</li>
                <li>Learn more about gym, training and technique</li>
                <li>Become more confident like your idol</li>
              </ol>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <div className="carousel-card">
              <h3>
                The <b>ONLY</b> Rules:
              </h3>
              <ul className="rules-list mt-3 mb-3">
                <li className="rule-item">
                  <p>
                    <b>Rest</b>
                  </p>
                  <p>Ensure that you are taking rest days where necessary</p>
                </li>
                <li className="rule-item">
                  <p>
                    <b>Reps</b>
                  </p>
                  <p>
                    Every rep is a pause rep following a{" "}
                    <abbr title="2 seconds down - 2 seconds pause - 2 seconds up">
                      2 - 2 - 2 tempo
                    </abbr>
                  </p>
                </li>
                <li className="rule-item">
                  <p>
                    <b>Weight*</b>
                  </p>
                  <p>
                    Select the maximum weight that allows you to complete the
                    set with good form
                  </p>
                </li>
              </ul>
              <small>
                * The first and second set should be at 75% and 85% of you
                working weight used for the last two sets.
              </small>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <div className="carousel-card">
              <h3>The Training Plan</h3>
              <p className="mt-3 mb-2">
                This training plan uses a structure know as the <b>Bro Split</b>
                , and follows the rotation:
              </p>
              <p className="mb-2">
                <b>
                  <i>Push &rarr; Pull &rarr; Legs &rarr; Repeat</i>
                </b>
              </p>
              <p className="mb-0">
                Start the workout plan with passion and you will see results
                before you know it!
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
}
