let hooks: any[] = [];
let hookIndex = 0;

let rootVNode: any = null;
let rootContainer: HTMLElement | null = null;

function createElement(type: any, props: any, ...children: any[]) {
  return {
    type,
    props: {
      ...(props || {}),
      children,
    },
  };
}

function useState(initialValue: any) {
  const currentIndex = hookIndex;

  hooks[currentIndex] = hooks[currentIndex] ?? initialValue;

  function setState(newValue: any) {
    hooks[currentIndex] = newValue;
    rerender();
  }

  const stateValue = hooks[currentIndex];
  hookIndex++;

  return [stateValue, setState];
}

function useEffect(callback: Function, deps?: any[]) {
  const currentIndex = hookIndex;

  const oldDeps = hooks[currentIndex];
  let hasChanged = true;

  if (oldDeps) {
    hasChanged = deps ? deps.some((dep, i) => dep !== oldDeps[i]) : true;
  }

  if (hasChanged) {
    setTimeout(callback);
    hooks[currentIndex] = deps;
  }

  hookIndex++;
}

function rerender() {
  if (!rootContainer) return;

  rootContainer.innerHTML = "";
  hookIndex = 0;

  render(rootVNode, rootContainer);
}

function render(vnode: any, container: HTMLElement) {
  if (rootContainer === null) {
    rootVNode = vnode;
    rootContainer = container;
  }

  // TEXT NODE
  if (typeof vnode === "string" || typeof vnode === "number") {
    container.appendChild(document.createTextNode(String(vnode)));
    return;
  }

  // FUNCTION COMPONENT
  if (typeof vnode.type === "function") {
    hookIndex = 0;
    const componentVNode = vnode.type(vnode.props);
    render(componentVNode, container);
    return;
  }

  // DOM ELEMENT
  const el = document.createElement(vnode.type);

  for (const key in vnode.props) {
    if (key === "children") continue;
    const value = vnode.props[key];
    // EVENT HANDLER
    if (key.startsWith("on") && typeof value === "function") {
      const event = key.slice(2).toLowerCase();
      el.addEventListener(event, value);
    }
    // NORMAL DOM PROP
    else {
      el.setAttribute(key, value);
    }
  }

  vnode.props.children.flat().forEach((child: any) => {
    render(child, el);
  });

  container.appendChild(el);
}

export default {
  render,
  createElement,
  useState,
  useEffect,
};
