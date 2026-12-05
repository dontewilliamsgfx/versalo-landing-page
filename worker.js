// Serves the static landing page from ./public through the Sites asset binding.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
