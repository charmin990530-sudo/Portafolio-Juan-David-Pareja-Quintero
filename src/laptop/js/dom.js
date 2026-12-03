const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const frame = $(".frame"),
  stage = $(".stage"),
  screen = $(".screen");
const plate = $(".plate"),
  cut = $(".cut"),
  caseplate = $(".caseplate"),
  rig = $(".rig");
const trans = $(".trans"),
  film = $(".project-film"),
  still = $(".project-still");
const contact = $("dialog"),
  phone = matchMedia(
    "(max-width:1024px), (max-height:1024px) and (orientation:landscape)",
  );
const motion = matchMedia("(prefers-reduced-motion:reduce)");

export {
  $,
  $$,
  root,
  frame,
  stage,
  screen,
  plate,
  cut,
  caseplate,
  rig,
  trans,
  film,
  still,
  contact,
  phone,
  motion,
};
