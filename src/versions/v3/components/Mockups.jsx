import Image from "next/image";
import styles from "../mockups.module.css";

/* Small drawings of what each project does. Every one is drawn in three steps:
   data-from="1" shows from the second step on, data-only="0" in the first one
   only (see mockups.module.css). They are illustrations, not screenshots. */

/* The pictures are V2's (sources in public/v2/CREDITS.md). */
const TOOLS = [
  { name: "Videos", picture: "clapper-board" },
  { name: "Quizzes", picture: "puzzle-piece" },
  { name: "Progress", picture: "rocket" },
  { name: "Certificates", picture: "graduation-cap" },
];
const LESSONS = ["Introduction", "Core concepts", "First project", "Quiz and review"];

function LearnSphere() {
  return (
    <div className={styles.learn}>
      <ul data-only="0" className={styles.apart}>
        {TOOLS.map(({ name, picture }) => (
          <li key={name}>
            <Image src={`/v2/art/${picture}.webp`} alt="" width={256} height={256} sizes="160px" />
            {name}
          </li>
        ))}
      </ul>
      <div data-from="1" className={styles.course}>
        <small>Course</small>
        <b>JavaScript Foundations</b>
        <div className={styles.bar}>
          <span />
        </div>
        <ul>
          {LESSONS.map((lesson, index) => (
            <li key={lesson} style={{ "--i": index }}>
              <i /> {lesson}
            </li>
          ))}
        </ul>
      </div>
      <div data-from="1" className={styles.score}>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" />
          <circle cx="50" cy="50" r="42" pathLength="10" />
        </svg>
        <b>9/10</b>
        <small>Scored on the server</small>
      </div>
      <p data-from="2" className={styles.note}>
        <b>Study room</b>
        <span className={styles.bubble}>Did anyone finish lesson 3?</span>
        <span className={styles.bubble}>Yes, joining now</span>
      </p>
    </div>
  );
}

/* f free, h held, t taken */
const BAYS = "tfthtfftthftfttfhtftftfthttf";
const MY_BAY = 9;

function ParkEase() {
  return (
    <div className={styles.park}>
      <p className={styles.legend}>
        <b>Floor B</b>
        <span data-only="0">Which bay is free?</span>
        <span data-from="1">
          <i data-bay="f" /> Free <i data-bay="h" /> Held <i data-bay="t" /> Taken
        </span>
      </p>
      <ul>
        {[...BAYS].map((bay, index) => (
          <li key={index} data-bay={bay} data-mine={index === MY_BAY || undefined} style={{ "--i": index }}>
            {index === MY_BAY ? "B10" : ""}
          </li>
        ))}
      </ul>
      <p data-from="2" className={styles.note}>
        <b>B10 is yours</b>
        <span>Rate fixed at check-in</span>
        <span className={styles.running} />
      </p>
    </div>
  );
}

function DriveNow() {
  return (
    <div className={styles.drive}>
      <ul className={styles.days}>
        {Array.from({ length: 14 }, (_, day) => (
          <li key={day}>{day + 8}</li>
        ))}
      </ul>
      <div className={styles.bookings}>
        <span className={styles.first}>
          <b>Request A</b>
          <em data-from="1">Booked</em>
        </span>
        <span className={styles.second}>
          <b>Request B</b>
          <em data-from="1">Dates overlap</em>
        </span>
      </div>
      <p data-only="0" className={styles.question}>
        Same car, same days. Who gets it?
      </p>
      <p data-from="2" className={styles.note}>
        <b>One transaction</b>
        <span>Check dates</span>
        <span>Book</span>
        <span>Confirm</span>
      </p>
    </div>
  );
}

/* A pattern that looks like a QR code, but is not one. */
const CODE = "1110111101010101101111011100010011011010100111011";

function FoodRescue() {
  return (
    <div className={styles.food}>
      <svg viewBox="0 0 400 200" preserveAspectRatio="none">
        <path d="M0 60h400M0 150h400M90 0v200M250 0v200M330 0v200" />
        <path data-from="1" pathLength="1" d="M60 150H90V60h160v90h80" />
      </svg>
      <span className={styles.donor}>
        <i /> Bakery
        <small>12 meals, pick up by 8 pm</small>
      </span>
      <span data-from="1" className={styles.courier}>
        <i /> Volunteer
      </span>
      <span className={styles.ngo}>
        <i /> NGO
        <small data-only="0">Nothing nearby yet</small>
        <small data-from="1">Requested 12 meals</small>
      </span>
      <p data-from="2" className={styles.note}>
        <b>Handover confirmed</b>
        <span>Scanned by the volunteer</span>
        <span className={styles.code}>
          {[...CODE].map((cell, index) => (
            <i key={index} data-on={cell === "1" || undefined} />
          ))}
        </span>
      </p>
    </div>
  );
}

const MOCKUPS = {
  learnsphere: LearnSphere,
  parkease: ParkEase,
  drivenow: DriveNow,
  foodrescue: FoodRescue,
};
export default MOCKUPS;
