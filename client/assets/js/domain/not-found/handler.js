export default function notFoundHandler(ctx) {
  return import("./composer.js")
    .then(({ default: notFoundComposer }) =>
      notFoundComposer(ctx));
}