export default async function showHandler(ctx) {
  return import("./composer.js")
    .then(({ default: showComposer }) =>
      showComposer(ctx));
}