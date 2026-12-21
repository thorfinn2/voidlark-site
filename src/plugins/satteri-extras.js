function isExternal(href) {
  return typeof href === 'string' && /^https?:\/\//i.test(href);
}

export const externalLinks = {
  name: 'voidlark-external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (!isExternal(href)) return;
      const rel = new Set(
        String(node.properties?.rel ?? '')
          .split(/\s+/)
          .filter(Boolean),
      );
      rel.add('noopener');
      rel.add('noreferrer');
      ctx.setProperty(node, 'rel', [...rel].join(' '));
      ctx.setProperty(node, 'referrerPolicy', 'no-referrer');
    },
  },
};

export const scrollRegions = {
  name: 'voidlark-scroll-regions',
  before(_root, ctx) {
    ctx.data.voidlarkTables = 0;
    ctx.data.voidlarkCodes = 0;
  },
  element: [
    {
      filter: ['th'],
      visit(node, ctx) {
        if (!node.properties?.scope) ctx.setProperty(node, 'scope', 'col');
      },
    },
    {
      filter: ['table'],
      visit(node, ctx) {
        const count = Number(ctx.data.voidlarkTables ?? 0) + 1;
        ctx.data.voidlarkTables = count;
        ctx.wrapNode(node, region(`Tableau ${count}, défilement horizontal si besoin`, 'table-scroll'));
      },
    },
    {
      filter: ['pre'],
      visit(node, ctx) {
        const count = Number(ctx.data.voidlarkCodes ?? 0) + 1;
        ctx.data.voidlarkCodes = count;
        ctx.wrapNode(node, region(`Extrait de code ${count}, défilement horizontal si besoin`, 'code-scroll'));
      },
    },
  ],
};

function region(label, className) {
  return {
    type: 'element',
    tagName: 'div',
    properties: {
      className: [className],
      tabIndex: 0,
      role: 'region',
      ariaLabel: label,
    },
    children: [],
  };
}
