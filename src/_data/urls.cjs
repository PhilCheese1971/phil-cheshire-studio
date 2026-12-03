const isProd = process.env.ELEVENTY_RUN_MODE === "build";
const root = isProd ? "https://philcheese.studio" : "";

module.exports = {
  home: `${root}/`,
  web: isProd ? "https://philcheese.studio" : "/recent-web-work/",
  film: isProd ? "https://philcheese.studio" : "/video-and-film-editing/",
  music: isProd ? "https://philcheese.studio" : "/songwriting-and-production/",
  about: `${root}/about-me/`,
  contact: `${root}/talk-to-me/`,
  other: `${root}/other-interests/`
};