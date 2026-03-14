function createElement(type: any, props: any, ...children: any[]) {
  return {
    type,
    props: {
      ...(props || {}),
      children,
    },
  };
}

function render(vnode: any, container: HTMLElement) {
  // TEXT NODE
  if (typeof vnode === "string" || typeof vnode === "number") {
    container.appendChild(document.createTextNode(String(vnode)));
    return;
  }

  // FUNCTION COMPONENT
  if (typeof vnode.type === "function") {
    const componentVNode = vnode.type(vnode.props);
    render(componentVNode, container);
    return;
  }

  // DOM ELEMENT
  const el = document.createElement(vnode.type);

  for (const key in vnode.props) {
    if (key !== "children") {
      el.setAttribute(key, vnode.props[key]);
    }
  }

  vnode.props.children.forEach((child: any) => {
    render(child, el);
  });

  container.appendChild(el);
}

export default { render, createElement };
