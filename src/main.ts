import "./style.css";
import { startSaveTheDate } from "./saveTheDate";

startSaveTheDate();

const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.2 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const cue = document.querySelector(".scroll-cue");
const hideCue = () => {
  if (window.scrollY > 40) {
    cue?.classList.add("hidden");
    window.removeEventListener("scroll", hideCue);
  }
};
window.addEventListener("scroll", hideCue, { passive: true });
