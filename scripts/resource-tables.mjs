// Preserve native table semantics and allow keyboard scrolling without client JS.
export default function resourceTables() {
  return (tree) => {
    let number = 0;
    function wrap(node) {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.tagName !== "table") {
          wrap(child);
          return child;
        }
        const id = "table-help-" + ++number;
        return {
          type: "element",
          tagName: "div",
          properties: { className: ["table-container"] },
          children: [
            {
              type: "element",
              tagName: "p",
              properties: { id, className: ["table-hint"] },
              children: [
                {
                  type: "text",
                  value: "Scroll horizontally to see all columns.",
                },
              ],
            },
            {
              type: "element",
              tagName: "div",
              properties: {
                className: ["table-scroll"],
                role: "region",
                tabIndex: 0,
                ariaLabel: "Resource table " + number,
                ariaDescribedBy: [id],
              },
              children: [child],
            },
          ],
        };
      });
    }
    wrap(tree);
  };
}
