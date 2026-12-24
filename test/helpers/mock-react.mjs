// Tiny React hooks runtime used only by the hook tests. The build imports 'react' as an
// external module; the test file redirects that specifier here via module.registerHooks.

let currentRenderer = null;

function nextHook(create) {
  const renderer = currentRenderer;
  if (!renderer) throw new Error("Hook called outside render");
  const index = renderer.index++;
  if (!(index in renderer.hooks)) renderer.hooks[index] = create();
  return renderer.hooks[index];
}

function shallowEqual(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  for (let i = 0; i < left.length; i++) {
    if (!Object.is(left[i], right[i])) return false;
  }
  return true;
}

export function useRef(initialValue) {
  return nextHook(() => ({ current: initialValue }));
}

export function useState(initialValue) {
  const renderer = currentRenderer;
  const hook = nextHook(() => ({
    value: typeof initialValue === "function" ? initialValue() : initialValue,
  }));
  if (!hook.setter) {
    hook.setter = (next) => {
      const nextValue = typeof next === "function" ? next(hook.value) : next;
      if (Object.is(hook.value, nextValue)) return;
      hook.value = nextValue;
      if (renderer.isRunningEffects) renderer.needsRerender = true;
      else if (renderer.onUpdate) renderer.onUpdate();
    };
  }
  return [hook.value, hook.setter];
}

export function useCallback(callback, deps) {
  const hook = nextHook(() => ({ callback, deps }));
  if (!hook.deps || !deps || !shallowEqual(hook.deps, deps)) {
    hook.callback = callback;
    hook.deps = deps;
  }
  return hook.callback;
}

export function useEffect(effect, deps) {
  const renderer = currentRenderer;
  const hook = nextHook(() => ({
    mounted: false,
    deps: undefined,
    cleanup: undefined,
  }));
  renderer.pendingEffects.push({ hook, effect, deps });
}

export function renderHook(callback, options = {}) {
  const strictMode = Boolean(options.strictMode);
  const renderer = {
    callback,
    hooks: [],
    pendingEffects: [],
    index: 0,
    result: null,
    onUpdate: null,
    isRunningEffects: false,
    needsRerender: false,
  };

  const runEffects = () => {
    const effects = renderer.pendingEffects;
    for (const { hook, effect, deps } of effects) {
      const changed =
        !hook.mounted || !deps || !hook.deps || !shallowEqual(hook.deps, deps);
      if (!changed) continue;
      if (typeof hook.cleanup === "function") hook.cleanup();
      const initialMount = !hook.mounted;
      hook.cleanup = effect();
      hook.deps = deps;
      hook.mounted = true;
      if (strictMode && initialMount) {
        if (typeof hook.cleanup === "function") hook.cleanup();
        hook.cleanup = effect();
      }
    }
  };

  const run = () => {
    currentRenderer = renderer;
    renderer.index = 0;
    renderer.pendingEffects = [];
    renderer.needsRerender = false;
    try {
      renderer.result = renderer.callback();
    } finally {
      currentRenderer = null;
    }
    renderer.isRunningEffects = true;
    try {
      runEffects();
    } finally {
      renderer.isRunningEffects = false;
    }
    if (renderer.needsRerender) return run();
    return renderer.result;
  };

  run();

  return {
    get current() {
      return renderer.result;
    },
    rerender() {
      return run();
    },
    unmount() {
      for (const hook of renderer.hooks) {
        if (hook && typeof hook.cleanup === "function") {
          hook.cleanup();
          hook.cleanup = undefined;
        }
      }
    },
  };
}
