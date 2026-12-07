export default async function listHandler(ctx) {
  return import("./composer.js")
    .then(({ default: listComposer }) =>
      listComposer(ctx));
}