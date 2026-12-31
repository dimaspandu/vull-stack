import createLoadingView from "../components/loading/view.jsx";
import createLoadingViewModel from "../components/loading/viewModel.js";

const viewModel = createLoadingViewModel();

let mounted = false;
let pending = 0;

function mount() {
  if (mounted) return;

  const portal = document.getElementById("portal");
  if (!portal) return;

  mounted = true;

  document.createElement(portal).setChildren(createLoadingView(viewModel));
}

export function showLoading() {
  pending++;
  viewModel.show();
  mount();
}

export function hideLoading() {
  pending = Math.max(0, pending - 1);
  if (pending === 0) {
    viewModel.hide();
  }
}

export function withLoading(handler) {
  return async (ctx) => {
    if (ctx.firstArrive && ctx.isInitialRoute) {
      return handler(ctx);
    }

    showLoading();

    window.scrollTo(0, 0);

    try {
      return await handler(ctx);
    } finally {
      hideLoading();
    }
  };
}
