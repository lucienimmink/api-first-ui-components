/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Dt = typeof window < "u" && window.customElements != null && window.customElements.polyfillWrapFlushCallback !== void 0, xt = (n, t, e = null) => {
  for (; t !== e; ) {
    const s = t.nextSibling;
    n.removeChild(t), t = s;
  }
};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const S = `{{lit-${String(Math.random()).slice(2)}}}`, ie = `<!--${S}-->`, jt = new RegExp(`${S}|${ie}`), j = "$lit$";
class ne {
  constructor(t, e) {
    this.parts = [], this.element = e;
    const s = [], i = [], r = document.createTreeWalker(e.content, 133, null, !1);
    let o = 0, a = -1, h = 0;
    const { strings: c, values: { length: d } } = t;
    for (; h < d; ) {
      const l = r.nextNode();
      if (l === null) {
        r.currentNode = i.pop();
        continue;
      }
      if (a++, l.nodeType === 1) {
        if (l.hasAttributes()) {
          const p = l.attributes, { length: f } = p;
          let m = 0;
          for (let _ = 0; _ < f; _++)
            Ft(p[_].name, j) && m++;
          for (; m-- > 0; ) {
            const _ = c[h], N = wt.exec(_)[2], O = N.toLowerCase() + j, E = l.getAttribute(O);
            l.removeAttribute(O);
            const b = E.split(jt);
            this.parts.push({ type: "attribute", index: a, name: N, strings: b }), h += b.length - 1;
          }
        }
        l.tagName === "TEMPLATE" && (i.push(l), r.currentNode = l.content);
      } else if (l.nodeType === 3) {
        const p = l.data;
        if (p.indexOf(S) >= 0) {
          const f = l.parentNode, m = p.split(jt), _ = m.length - 1;
          for (let N = 0; N < _; N++) {
            let O, E = m[N];
            if (E === "")
              O = A();
            else {
              const b = wt.exec(E);
              b !== null && Ft(b[2], j) && (E = E.slice(0, b.index) + b[1] + b[2].slice(0, -j.length) + b[3]), O = document.createTextNode(E);
            }
            f.insertBefore(O, l), this.parts.push({ type: "node", index: ++a });
          }
          m[_] === "" ? (f.insertBefore(A(), l), s.push(l)) : l.data = m[_], h += _;
        }
      } else if (l.nodeType === 8)
        if (l.data === S) {
          const p = l.parentNode;
          (l.previousSibling === null || a === o) && (a++, p.insertBefore(A(), l)), o = a, this.parts.push({ type: "node", index: a }), l.nextSibling === null ? l.data = "" : (s.push(l), a--), h++;
        } else {
          let p = -1;
          for (; (p = l.data.indexOf(S, p + 1)) !== -1; )
            this.parts.push({ type: "node", index: -1 }), h++;
        }
    }
    for (const l of s)
      l.parentNode.removeChild(l);
  }
}
const Ft = (n, t) => {
  const e = n.length - t.length;
  return e >= 0 && n.slice(e) === t;
}, re = (n) => n.index !== -1, A = () => document.createComment(""), wt = (
  // eslint-disable-next-line no-control-regex
  /([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/
);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Et = 133;
function oe(n, t) {
  const { element: { content: e }, parts: s } = n, i = document.createTreeWalker(e, Et, null, !1);
  let r = F(s), o = s[r], a = -1, h = 0;
  const c = [];
  let d = null;
  for (; i.nextNode(); ) {
    a++;
    const l = i.currentNode;
    for (l.previousSibling === d && (d = null), t.has(l) && (c.push(l), d === null && (d = l)), d !== null && h++; o !== void 0 && o.index === a; )
      o.index = d !== null ? -1 : o.index - h, r = F(s, r), o = s[r];
  }
  c.forEach((l) => l.parentNode.removeChild(l));
}
const Ee = (n) => {
  let t = n.nodeType === 11 ? 0 : 1;
  const e = document.createTreeWalker(n, Et, null, !1);
  for (; e.nextNode(); )
    t++;
  return t;
}, F = (n, t = -1) => {
  for (let e = t + 1; e < n.length; e++) {
    const s = n[e];
    if (re(s))
      return e;
  }
  return -1;
};
function Pe(n, t, e = null) {
  const { element: { content: s }, parts: i } = n;
  if (e == null) {
    s.appendChild(t);
    return;
  }
  const r = document.createTreeWalker(s, Et, null, !1);
  let o = F(i), a = 0, h = -1;
  for (; r.nextNode(); )
    for (h++, r.currentNode === e && (a = Ee(t), e.parentNode.insertBefore(t, e)); o !== -1 && i[o].index === h; ) {
      if (a > 0) {
        for (; o !== -1; )
          i[o].index += a, o = F(i, o);
        return;
      }
      o = F(i, o);
    }
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const ae = /* @__PURE__ */ new WeakMap(), Te = (n) => (...t) => {
  const e = n(...t);
  return ae.set(e, !0), e;
}, W = (n) => typeof n == "function" && ae.has(n);
/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const y = {}, Ht = {};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
class bt {
  constructor(t, e, s) {
    this.__parts = [], this.template = t, this.processor = e, this.options = s;
  }
  update(t) {
    let e = 0;
    for (const s of this.__parts)
      s !== void 0 && s.setValue(t[e]), e++;
    for (const s of this.__parts)
      s !== void 0 && s.commit();
  }
  _clone() {
    const t = Dt ? this.template.element.content.cloneNode(!0) : document.importNode(this.template.element.content, !0), e = [], s = this.template.parts, i = document.createTreeWalker(t, 133, null, !1);
    let r = 0, o = 0, a, h = i.nextNode();
    for (; r < s.length; ) {
      if (a = s[r], !re(a)) {
        this.__parts.push(void 0), r++;
        continue;
      }
      for (; o < a.index; )
        o++, h.nodeName === "TEMPLATE" && (e.push(h), i.currentNode = h.content), (h = i.nextNode()) === null && (i.currentNode = e.pop(), h = i.nextNode());
      if (a.type === "node") {
        const c = this.processor.handleTextExpression(this.options);
        c.insertAfterNode(h.previousSibling), this.__parts.push(c);
      } else
        this.__parts.push(...this.processor.handleAttributeExpressions(h, a.name, a.strings, this.options));
      r++;
    }
    return Dt && (document.adoptNode(t), customElements.upgrade(t)), t;
  }
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Lt = window.trustedTypes && trustedTypes.createPolicy("lit-html", { createHTML: (n) => n }), Ce = ` ${S} `;
class he {
  constructor(t, e, s, i) {
    this.strings = t, this.values = e, this.type = s, this.processor = i;
  }
  /**
   * Returns a string of HTML used to create a `<template>` element.
   */
  getHTML() {
    const t = this.strings.length - 1;
    let e = "", s = !1;
    for (let i = 0; i < t; i++) {
      const r = this.strings[i], o = r.lastIndexOf("<!--");
      s = (o > -1 || s) && r.indexOf("-->", o + 1) === -1;
      const a = wt.exec(r);
      a === null ? e += r + (s ? Ce : ie) : e += r.substr(0, a.index) + a[1] + a[2] + j + a[3] + S;
    }
    return e += this.strings[t], e;
  }
  getTemplateElement() {
    const t = document.createElement("template");
    let e = this.getHTML();
    return Lt !== void 0 && (e = Lt.createHTML(e)), t.innerHTML = e, t;
  }
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Pt = (n) => n === null || !(typeof n == "object" || typeof n == "function"), St = (n) => Array.isArray(n) || // eslint-disable-next-line @typescript-eslint/no-explicit-any
!!(n && n[Symbol.iterator]);
class le {
  constructor(t, e, s) {
    this.dirty = !0, this.element = t, this.name = e, this.strings = s, this.parts = [];
    for (let i = 0; i < s.length - 1; i++)
      this.parts[i] = this._createPart();
  }
  /**
   * Creates a single part. Override this to create a differnt type of part.
   */
  _createPart() {
    return new Tt(this);
  }
  _getValue() {
    const t = this.strings, e = t.length - 1, s = this.parts;
    if (e === 1 && t[0] === "" && t[1] === "") {
      const r = s[0].value;
      if (typeof r == "symbol")
        return String(r);
      if (typeof r == "string" || !St(r))
        return r;
    }
    let i = "";
    for (let r = 0; r < e; r++) {
      i += t[r];
      const o = s[r];
      if (o !== void 0) {
        const a = o.value;
        if (Pt(a) || !St(a))
          i += typeof a == "string" ? a : String(a);
        else
          for (const h of a)
            i += typeof h == "string" ? h : String(h);
      }
    }
    return i += t[e], i;
  }
  commit() {
    this.dirty && (this.dirty = !1, this.element.setAttribute(this.name, this._getValue()));
  }
}
class Tt {
  constructor(t) {
    this.value = void 0, this.committer = t;
  }
  setValue(t) {
    t !== y && (!Pt(t) || t !== this.value) && (this.value = t, W(t) || (this.committer.dirty = !0));
  }
  commit() {
    for (; W(this.value); ) {
      const t = this.value;
      this.value = y, t(this);
    }
    this.value !== y && this.committer.commit();
  }
}
class at {
  constructor(t) {
    this.value = void 0, this.__pendingValue = void 0, this.options = t;
  }
  /**
   * Appends this part into a container.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  appendInto(t) {
    this.startNode = t.appendChild(A()), this.endNode = t.appendChild(A());
  }
  /**
   * Inserts this part after the `ref` node (between `ref` and `ref`'s next
   * sibling). Both `ref` and its next sibling must be static, unchanging nodes
   * such as those that appear in a literal section of a template.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  insertAfterNode(t) {
    this.startNode = t, this.endNode = t.nextSibling;
  }
  /**
   * Appends this part into a parent part.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  appendIntoPart(t) {
    t.__insert(this.startNode = A()), t.__insert(this.endNode = A());
  }
  /**
   * Inserts this part after the `ref` part.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  insertAfterPart(t) {
    t.__insert(this.startNode = A()), this.endNode = t.endNode, t.endNode = this.startNode;
  }
  setValue(t) {
    this.__pendingValue = t;
  }
  commit() {
    if (this.startNode.parentNode === null)
      return;
    for (; W(this.__pendingValue); ) {
      const e = this.__pendingValue;
      this.__pendingValue = y, e(this);
    }
    const t = this.__pendingValue;
    t !== y && (Pt(t) ? t !== this.value && this.__commitText(t) : t instanceof he ? this.__commitTemplateResult(t) : t instanceof Node ? this.__commitNode(t) : St(t) ? this.__commitIterable(t) : t === Ht ? (this.value = Ht, this.clear()) : this.__commitText(t));
  }
  __insert(t) {
    this.endNode.parentNode.insertBefore(t, this.endNode);
  }
  __commitNode(t) {
    this.value !== t && (this.clear(), this.__insert(t), this.value = t);
  }
  __commitText(t) {
    const e = this.startNode.nextSibling;
    t = t ?? "";
    const s = typeof t == "string" ? t : String(t);
    e === this.endNode.previousSibling && e.nodeType === 3 ? e.data = s : this.__commitNode(document.createTextNode(s)), this.value = t;
  }
  __commitTemplateResult(t) {
    const e = this.options.templateFactory(t);
    if (this.value instanceof bt && this.value.template === e)
      this.value.update(t.values);
    else {
      const s = new bt(e, t.processor, this.options), i = s._clone();
      s.update(t.values), this.__commitNode(i), this.value = s;
    }
  }
  __commitIterable(t) {
    Array.isArray(this.value) || (this.value = [], this.clear());
    const e = this.value;
    let s = 0, i;
    for (const r of t)
      i = e[s], i === void 0 && (i = new at(this.options), e.push(i), s === 0 ? i.appendIntoPart(this) : i.insertAfterPart(e[s - 1])), i.setValue(r), i.commit(), s++;
    s < e.length && (e.length = s, this.clear(i && i.endNode));
  }
  clear(t = this.startNode) {
    xt(this.startNode.parentNode, t.nextSibling, this.endNode);
  }
}
class ke {
  constructor(t, e, s) {
    if (this.value = void 0, this.__pendingValue = void 0, s.length !== 2 || s[0] !== "" || s[1] !== "")
      throw new Error("Boolean attributes can only contain a single expression");
    this.element = t, this.name = e, this.strings = s;
  }
  setValue(t) {
    this.__pendingValue = t;
  }
  commit() {
    for (; W(this.__pendingValue); ) {
      const e = this.__pendingValue;
      this.__pendingValue = y, e(this);
    }
    if (this.__pendingValue === y)
      return;
    const t = !!this.__pendingValue;
    this.value !== t && (t ? this.element.setAttribute(this.name, "") : this.element.removeAttribute(this.name), this.value = t), this.__pendingValue = y;
  }
}
class Ne extends le {
  constructor(t, e, s) {
    super(t, e, s), this.single = s.length === 2 && s[0] === "" && s[1] === "";
  }
  _createPart() {
    return new ce(this);
  }
  _getValue() {
    return this.single ? this.parts[0].value : super._getValue();
  }
  commit() {
    this.dirty && (this.dirty = !1, this.element[this.name] = this._getValue());
  }
}
class ce extends Tt {
}
let de = !1;
(() => {
  try {
    const n = {
      get capture() {
        return de = !0, !1;
      }
    };
    window.addEventListener("test", n, n), window.removeEventListener("test", n, n);
  } catch {
  }
})();
class Oe {
  constructor(t, e, s) {
    this.value = void 0, this.__pendingValue = void 0, this.element = t, this.eventName = e, this.eventContext = s, this.__boundHandleEvent = (i) => this.handleEvent(i);
  }
  setValue(t) {
    this.__pendingValue = t;
  }
  commit() {
    for (; W(this.__pendingValue); ) {
      const r = this.__pendingValue;
      this.__pendingValue = y, r(this);
    }
    if (this.__pendingValue === y)
      return;
    const t = this.__pendingValue, e = this.value, s = t == null || e != null && (t.capture !== e.capture || t.once !== e.once || t.passive !== e.passive), i = t != null && (e == null || s);
    s && this.element.removeEventListener(this.eventName, this.__boundHandleEvent, this.__options), i && (this.__options = Re(t), this.element.addEventListener(this.eventName, this.__boundHandleEvent, this.__options)), this.value = t, this.__pendingValue = y;
  }
  handleEvent(t) {
    typeof this.value == "function" ? this.value.call(this.eventContext || this.element, t) : this.value.handleEvent(t);
  }
}
const Re = (n) => n && (de ? { capture: n.capture, passive: n.passive, once: n.once } : n.capture);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
function Ue(n) {
  let t = B.get(n.type);
  t === void 0 && (t = {
    stringsArray: /* @__PURE__ */ new WeakMap(),
    keyString: /* @__PURE__ */ new Map()
  }, B.set(n.type, t));
  let e = t.stringsArray.get(n.strings);
  if (e !== void 0)
    return e;
  const s = n.strings.join(S);
  return e = t.keyString.get(s), e === void 0 && (e = new ne(n, n.getTemplateElement()), t.keyString.set(s, e)), t.stringsArray.set(n.strings, e), e;
}
const B = /* @__PURE__ */ new Map();
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const U = /* @__PURE__ */ new WeakMap(), Ie = (n, t, e) => {
  let s = U.get(t);
  s === void 0 && (xt(t, t.firstChild), U.set(t, s = new at(Object.assign({ templateFactory: Ue }, e))), s.appendInto(t)), s.setValue(n), s.commit();
};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
class Me {
  /**
   * Create parts for an attribute-position binding, given the event, attribute
   * name, and string literals.
   *
   * @param element The element containing the binding
   * @param name  The attribute name
   * @param strings The string literals. There are always at least two strings,
   *   event for fully-controlled bindings with a single expression.
   */
  handleAttributeExpressions(t, e, s, i) {
    const r = e[0];
    return r === "." ? new Ne(t, e.slice(1), s).parts : r === "@" ? [new Oe(t, e.slice(1), i.eventContext)] : r === "?" ? [new ke(t, e.slice(1), s)] : new le(t, e, s).parts;
  }
  /**
   * Create parts for a text-position binding.
   * @param templateFactory
   */
  handleTextExpression(t) {
    return new at(t);
  }
}
const Ve = new Me();
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
typeof window < "u" && (window.litHtmlVersions || (window.litHtmlVersions = [])).push("1.4.1");
const et = (n, ...t) => new he(n, t, "html", Ve);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const pe = (n, t) => `${n}--${t}`;
let it = !0;
typeof window.ShadyCSS > "u" ? it = !1 : typeof window.ShadyCSS.prepareTemplateDom > "u" && (console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."), it = !1);
const De = (n) => (t) => {
  const e = pe(t.type, n);
  let s = B.get(e);
  s === void 0 && (s = {
    stringsArray: /* @__PURE__ */ new WeakMap(),
    keyString: /* @__PURE__ */ new Map()
  }, B.set(e, s));
  let i = s.stringsArray.get(t.strings);
  if (i !== void 0)
    return i;
  const r = t.strings.join(S);
  if (i = s.keyString.get(r), i === void 0) {
    const o = t.getTemplateElement();
    it && window.ShadyCSS.prepareTemplateDom(o, n), i = new ne(t, o), s.keyString.set(r, i);
  }
  return s.stringsArray.set(t.strings, i), i;
}, je = ["html", "svg"], Fe = (n) => {
  je.forEach((t) => {
    const e = B.get(pe(t, n));
    e !== void 0 && e.keyString.forEach((s) => {
      const { element: { content: i } } = s, r = /* @__PURE__ */ new Set();
      Array.from(i.querySelectorAll("style")).forEach((o) => {
        r.add(o);
      }), oe(s, r);
    });
  });
}, ue = /* @__PURE__ */ new Set(), He = (n, t, e) => {
  ue.add(n);
  const s = e ? e.element : document.createElement("template"), i = t.querySelectorAll("style"), { length: r } = i;
  if (r === 0) {
    window.ShadyCSS.prepareTemplateStyles(s, n);
    return;
  }
  const o = document.createElement("style");
  for (let c = 0; c < r; c++) {
    const d = i[c];
    d.parentNode.removeChild(d), o.textContent += d.textContent;
  }
  Fe(n);
  const a = s.content;
  e ? Pe(e, o, a.firstChild) : a.insertBefore(o, a.firstChild), window.ShadyCSS.prepareTemplateStyles(s, n);
  const h = a.querySelector("style");
  if (window.ShadyCSS.nativeShadow && h !== null)
    t.insertBefore(h.cloneNode(!0), t.firstChild);
  else if (e) {
    a.insertBefore(o, a.firstChild);
    const c = /* @__PURE__ */ new Set();
    c.add(o), oe(e, c);
  }
}, Le = (n, t, e) => {
  if (!e || typeof e != "object" || !e.scopeName)
    throw new Error("The `scopeName` option is required.");
  const s = e.scopeName, i = U.has(t), r = it && t.nodeType === 11 && !!t.host, o = r && !ue.has(s), a = o ? document.createDocumentFragment() : t;
  if (Ie(n, a, Object.assign({ templateFactory: De(s) }, e)), o) {
    const h = U.get(a);
    U.delete(a);
    const c = h.value instanceof bt ? h.value.template : void 0;
    He(s, a, c), xt(t, t.firstChild), t.appendChild(a), U.set(t, h);
  }
  !i && r && window.ShadyCSS.styleElement(t.host);
};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
var fe;
window.JSCompiler_renameProperty = (n, t) => n;
const vt = {
  toAttribute(n, t) {
    switch (t) {
      case Boolean:
        return n ? "" : null;
      case Object:
      case Array:
        return n == null ? n : JSON.stringify(n);
    }
    return n;
  },
  fromAttribute(n, t) {
    switch (t) {
      case Boolean:
        return n !== null;
      case Number:
        return n === null ? null : Number(n);
      case Object:
      case Array:
        return JSON.parse(n);
    }
    return n;
  }
}, me = (n, t) => t !== n && (t === t || n === n), ct = {
  attribute: !0,
  type: String,
  converter: vt,
  reflect: !1,
  hasChanged: me
}, dt = 1, pt = 4, ut = 8, ft = 16, At = "finalized";
class ye extends HTMLElement {
  constructor() {
    super(), this.initialize();
  }
  /**
   * Returns a list of attributes corresponding to the registered properties.
   * @nocollapse
   */
  static get observedAttributes() {
    this.finalize();
    const t = [];
    return this._classProperties.forEach((e, s) => {
      const i = this._attributeNameForProperty(s, e);
      i !== void 0 && (this._attributeToPropertyMap.set(i, s), t.push(i));
    }), t;
  }
  /**
   * Ensures the private `_classProperties` property metadata is created.
   * In addition to `finalize` this is also called in `createProperty` to
   * ensure the `@property` decorator can add property metadata.
   */
  /** @nocollapse */
  static _ensureClassProperties() {
    if (!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties", this))) {
      this._classProperties = /* @__PURE__ */ new Map();
      const t = Object.getPrototypeOf(this)._classProperties;
      t !== void 0 && t.forEach((e, s) => this._classProperties.set(s, e));
    }
  }
  /**
   * Creates a property accessor on the element prototype if one does not exist
   * and stores a PropertyDeclaration for the property with the given options.
   * The property setter calls the property's `hasChanged` property option
   * or uses a strict identity check to determine whether or not to request
   * an update.
   *
   * This method may be overridden to customize properties; however,
   * when doing so, it's important to call `super.createProperty` to ensure
   * the property is setup correctly. This method calls
   * `getPropertyDescriptor` internally to get a descriptor to install.
   * To customize what properties do when they are get or set, override
   * `getPropertyDescriptor`. To customize the options for a property,
   * implement `createProperty` like this:
   *
   * static createProperty(name, options) {
   *   options = Object.assign(options, {myOption: true});
   *   super.createProperty(name, options);
   * }
   *
   * @nocollapse
   */
  static createProperty(t, e = ct) {
    if (this._ensureClassProperties(), this._classProperties.set(t, e), e.noAccessor || this.prototype.hasOwnProperty(t))
      return;
    const s = typeof t == "symbol" ? Symbol() : `__${t}`, i = this.getPropertyDescriptor(t, s, e);
    i !== void 0 && Object.defineProperty(this.prototype, t, i);
  }
  /**
   * Returns a property descriptor to be defined on the given named property.
   * If no descriptor is returned, the property will not become an accessor.
   * For example,
   *
   *   class MyElement extends LitElement {
   *     static getPropertyDescriptor(name, key, options) {
   *       const defaultDescriptor =
   *           super.getPropertyDescriptor(name, key, options);
   *       const setter = defaultDescriptor.set;
   *       return {
   *         get: defaultDescriptor.get,
   *         set(value) {
   *           setter.call(this, value);
   *           // custom action.
   *         },
   *         configurable: true,
   *         enumerable: true
   *       }
   *     }
   *   }
   *
   * @nocollapse
   */
  static getPropertyDescriptor(t, e, s) {
    return {
      // tslint:disable-next-line:no-any no symbol in index
      get() {
        return this[e];
      },
      set(i) {
        const r = this[t];
        this[e] = i, this.requestUpdateInternal(t, r, s);
      },
      configurable: !0,
      enumerable: !0
    };
  }
  /**
   * Returns the property options associated with the given property.
   * These options are defined with a PropertyDeclaration via the `properties`
   * object or the `@property` decorator and are registered in
   * `createProperty(...)`.
   *
   * Note, this method should be considered "final" and not overridden. To
   * customize the options for a given property, override `createProperty`.
   *
   * @nocollapse
   * @final
   */
  static getPropertyOptions(t) {
    return this._classProperties && this._classProperties.get(t) || ct;
  }
  /**
   * Creates property accessors for registered properties and ensures
   * any superclasses are also finalized.
   * @nocollapse
   */
  static finalize() {
    const t = Object.getPrototypeOf(this);
    if (t.hasOwnProperty(At) || t.finalize(), this[At] = !0, this._ensureClassProperties(), this._attributeToPropertyMap = /* @__PURE__ */ new Map(), this.hasOwnProperty(JSCompiler_renameProperty("properties", this))) {
      const e = this.properties, s = [
        ...Object.getOwnPropertyNames(e),
        ...typeof Object.getOwnPropertySymbols == "function" ? Object.getOwnPropertySymbols(e) : []
      ];
      for (const i of s)
        this.createProperty(i, e[i]);
    }
  }
  /**
   * Returns the property name for the given attribute `name`.
   * @nocollapse
   */
  static _attributeNameForProperty(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  /**
   * Returns true if a property should request an update.
   * Called when a property value is set and uses the `hasChanged`
   * option for the property if present or a strict identity check.
   * @nocollapse
   */
  static _valueHasChanged(t, e, s = me) {
    return s(t, e);
  }
  /**
   * Returns the property value for the given attribute value.
   * Called via the `attributeChangedCallback` and uses the property's
   * `converter` or `converter.fromAttribute` property option.
   * @nocollapse
   */
  static _propertyValueFromAttribute(t, e) {
    const s = e.type, i = e.converter || vt, r = typeof i == "function" ? i : i.fromAttribute;
    return r ? r(t, s) : t;
  }
  /**
   * Returns the attribute value for the given property value. If this
   * returns undefined, the property will *not* be reflected to an attribute.
   * If this returns null, the attribute will be removed, otherwise the
   * attribute will be set to the value.
   * This uses the property's `reflect` and `type.toAttribute` property options.
   * @nocollapse
   */
  static _propertyValueToAttribute(t, e) {
    if (e.reflect === void 0)
      return;
    const s = e.type, i = e.converter;
    return (i && i.toAttribute || vt.toAttribute)(t, s);
  }
  /**
   * Performs element initialization. By default captures any pre-set values for
   * registered properties.
   */
  initialize() {
    this._updateState = 0, this._updatePromise = new Promise((t) => this._enableUpdatingResolver = t), this._changedProperties = /* @__PURE__ */ new Map(), this._saveInstanceProperties(), this.requestUpdateInternal();
  }
  /**
   * Fixes any properties set on the instance before upgrade time.
   * Otherwise these would shadow the accessor and break these properties.
   * The properties are stored in a Map which is played back after the
   * constructor runs. Note, on very old versions of Safari (<=9) or Chrome
   * (<=41), properties created for native platform properties like (`id` or
   * `name`) may not have default values set in the element constructor. On
   * these browsers native properties appear on instances and therefore their
   * default value will overwrite any element default (e.g. if the element sets
   * this.id = 'id' in the constructor, the 'id' will become '' since this is
   * the native platform default).
   */
  _saveInstanceProperties() {
    this.constructor._classProperties.forEach((t, e) => {
      if (this.hasOwnProperty(e)) {
        const s = this[e];
        delete this[e], this._instanceProperties || (this._instanceProperties = /* @__PURE__ */ new Map()), this._instanceProperties.set(e, s);
      }
    });
  }
  /**
   * Applies previously saved instance properties.
   */
  _applyInstanceProperties() {
    this._instanceProperties.forEach((t, e) => this[e] = t), this._instanceProperties = void 0;
  }
  connectedCallback() {
    this.enableUpdating();
  }
  enableUpdating() {
    this._enableUpdatingResolver !== void 0 && (this._enableUpdatingResolver(), this._enableUpdatingResolver = void 0);
  }
  /**
   * Allows for `super.disconnectedCallback()` in extensions while
   * reserving the possibility of making non-breaking feature additions
   * when disconnecting at some point in the future.
   */
  disconnectedCallback() {
  }
  /**
   * Synchronizes property values when attributes change.
   */
  attributeChangedCallback(t, e, s) {
    e !== s && this._attributeToProperty(t, s);
  }
  _propertyToAttribute(t, e, s = ct) {
    const i = this.constructor, r = i._attributeNameForProperty(t, s);
    if (r !== void 0) {
      const o = i._propertyValueToAttribute(e, s);
      if (o === void 0)
        return;
      this._updateState = this._updateState | ut, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._updateState = this._updateState & ~ut;
    }
  }
  _attributeToProperty(t, e) {
    if (this._updateState & ut)
      return;
    const s = this.constructor, i = s._attributeToPropertyMap.get(t);
    if (i !== void 0) {
      const r = s.getPropertyOptions(i);
      this._updateState = this._updateState | ft, this[i] = // tslint:disable-next-line:no-any
      s._propertyValueFromAttribute(e, r), this._updateState = this._updateState & ~ft;
    }
  }
  /**
   * This protected version of `requestUpdate` does not access or return the
   * `updateComplete` promise. This promise can be overridden and is therefore
   * not free to access.
   */
  requestUpdateInternal(t, e, s) {
    let i = !0;
    if (t !== void 0) {
      const r = this.constructor;
      s = s || r.getPropertyOptions(t), r._valueHasChanged(this[t], e, s.hasChanged) ? (this._changedProperties.has(t) || this._changedProperties.set(t, e), s.reflect === !0 && !(this._updateState & ft) && (this._reflectingProperties === void 0 && (this._reflectingProperties = /* @__PURE__ */ new Map()), this._reflectingProperties.set(t, s))) : i = !1;
    }
    !this._hasRequestedUpdate && i && (this._updatePromise = this._enqueueUpdate());
  }
  /**
   * Requests an update which is processed asynchronously. This should
   * be called when an element should update based on some state not triggered
   * by setting a property. In this case, pass no arguments. It should also be
   * called when manually implementing a property setter. In this case, pass the
   * property `name` and `oldValue` to ensure that any configured property
   * options are honored. Returns the `updateComplete` Promise which is resolved
   * when the update completes.
   *
   * @param name {PropertyKey} (optional) name of requesting property
   * @param oldValue {any} (optional) old value of requesting property
   * @returns {Promise} A Promise that is resolved when the update completes.
   */
  requestUpdate(t, e) {
    return this.requestUpdateInternal(t, e), this.updateComplete;
  }
  /**
   * Sets up the element to asynchronously update.
   */
  async _enqueueUpdate() {
    this._updateState = this._updateState | pt;
    try {
      await this._updatePromise;
    } catch {
    }
    const t = this.performUpdate();
    return t != null && await t, !this._hasRequestedUpdate;
  }
  get _hasRequestedUpdate() {
    return this._updateState & pt;
  }
  get hasUpdated() {
    return this._updateState & dt;
  }
  /**
   * Performs an element update. Note, if an exception is thrown during the
   * update, `firstUpdated` and `updated` will not be called.
   *
   * You can override this method to change the timing of updates. If this
   * method is overridden, `super.performUpdate()` must be called.
   *
   * For instance, to schedule updates to occur just before the next frame:
   *
   * ```
   * protected async performUpdate(): Promise<unknown> {
   *   await new Promise((resolve) => requestAnimationFrame(() => resolve()));
   *   super.performUpdate();
   * }
   * ```
   */
  performUpdate() {
    if (!this._hasRequestedUpdate)
      return;
    this._instanceProperties && this._applyInstanceProperties();
    let t = !1;
    const e = this._changedProperties;
    try {
      t = this.shouldUpdate(e), t ? this.update(e) : this._markUpdated();
    } catch (s) {
      throw t = !1, this._markUpdated(), s;
    }
    t && (this._updateState & dt || (this._updateState = this._updateState | dt, this.firstUpdated(e)), this.updated(e));
  }
  _markUpdated() {
    this._changedProperties = /* @__PURE__ */ new Map(), this._updateState = this._updateState & ~pt;
  }
  /**
   * Returns a Promise that resolves when the element has completed updating.
   * The Promise value is a boolean that is `true` if the element completed the
   * update without triggering another update. The Promise result is `false` if
   * a property was set inside `updated()`. If the Promise is rejected, an
   * exception was thrown during the update.
   *
   * To await additional asynchronous work, override the `_getUpdateComplete`
   * method. For example, it is sometimes useful to await a rendered element
   * before fulfilling this Promise. To do this, first await
   * `super._getUpdateComplete()`, then any subsequent state.
   *
   * @returns {Promise} The Promise returns a boolean that indicates if the
   * update resolved without triggering another update.
   */
  get updateComplete() {
    return this._getUpdateComplete();
  }
  /**
   * Override point for the `updateComplete` promise.
   *
   * It is not safe to override the `updateComplete` getter directly due to a
   * limitation in TypeScript which means it is not possible to call a
   * superclass getter (e.g. `super.updateComplete.then(...)`) when the target
   * language is ES5 (https://github.com/microsoft/TypeScript/issues/338).
   * This method should be overridden instead. For example:
   *
   *   class MyElement extends LitElement {
   *     async _getUpdateComplete() {
   *       await super._getUpdateComplete();
   *       await this._myChild.updateComplete;
   *     }
   *   }
   * @deprecated Override `getUpdateComplete()` instead for forward
   *     compatibility with `lit-element` 3.0 / `@lit/reactive-element`.
   */
  _getUpdateComplete() {
    return this.getUpdateComplete();
  }
  /**
   * Override point for the `updateComplete` promise.
   *
   * It is not safe to override the `updateComplete` getter directly due to a
   * limitation in TypeScript which means it is not possible to call a
   * superclass getter (e.g. `super.updateComplete.then(...)`) when the target
   * language is ES5 (https://github.com/microsoft/TypeScript/issues/338).
   * This method should be overridden instead. For example:
   *
   *   class MyElement extends LitElement {
   *     async getUpdateComplete() {
   *       await super.getUpdateComplete();
   *       await this._myChild.updateComplete;
   *     }
   *   }
   */
  getUpdateComplete() {
    return this._updatePromise;
  }
  /**
   * Controls whether or not `update` should be called when the element requests
   * an update. By default, this method always returns `true`, but this can be
   * customized to control when to update.
   *
   * @param _changedProperties Map of changed properties with old values
   */
  shouldUpdate(t) {
    return !0;
  }
  /**
   * Updates the element. This method reflects property values to attributes.
   * It can be overridden to render and keep updated element DOM.
   * Setting properties inside this method will *not* trigger
   * another update.
   *
   * @param _changedProperties Map of changed properties with old values
   */
  update(t) {
    this._reflectingProperties !== void 0 && this._reflectingProperties.size > 0 && (this._reflectingProperties.forEach((e, s) => this._propertyToAttribute(s, this[s], e)), this._reflectingProperties = void 0), this._markUpdated();
  }
  /**
   * Invoked whenever the element is updated. Implement to perform
   * post-updating tasks via DOM APIs, for example, focusing an element.
   *
   * Setting properties inside this method will trigger the element to update
   * again after this update cycle completes.
   *
   * @param _changedProperties Map of changed properties with old values
   */
  updated(t) {
  }
  /**
   * Invoked when the element is first updated. Implement to perform one time
   * work on the element after update.
   *
   * Setting properties inside this method will trigger the element to update
   * again after this update cycle completes.
   *
   * @param _changedProperties Map of changed properties with old values
   */
  firstUpdated(t) {
  }
}
fe = At;
ye[fe] = !0;
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const qe = (n, t) => (window.customElements.define(n, t), t), We = (n, t) => {
  const { kind: e, elements: s } = t;
  return {
    kind: e,
    elements: s,
    // This callback is called once the class is otherwise fully defined
    finisher(i) {
      window.customElements.define(n, i);
    }
  };
}, ge = (n) => (t) => typeof t == "function" ? qe(n, t) : We(n, t), Be = (n, t) => t.kind === "method" && t.descriptor && !("value" in t.descriptor) ? Object.assign(Object.assign({}, t), { finisher(e) {
  e.createProperty(t.key, n);
} }) : {
  kind: "field",
  key: Symbol(),
  placement: "own",
  descriptor: {},
  // When @babel/plugin-proposal-decorators implements initializers,
  // do this instead of the initializer below. See:
  // https://github.com/babel/babel/issues/9260 extras: [
  //   {
  //     kind: 'initializer',
  //     placement: 'own',
  //     initializer: descriptor.initializer,
  //   }
  // ],
  initializer() {
    typeof t.initializer == "function" && (this[t.key] = t.initializer.call(this));
  },
  finisher(e) {
    e.createProperty(t.key, n);
  }
}, ze = (n, t, e) => {
  t.constructor.createProperty(e, n);
};
function g(n) {
  return (t, e) => e !== void 0 ? ze(n, t, e) : Be(n, t);
}
/**
@license
Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at
http://polymer.github.io/LICENSE.txt The complete set of authors may be found at
http://polymer.github.io/AUTHORS.txt The complete set of contributors may be
found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by Google as
part of the polymer project is also subject to an additional IP rights grant
found at http://polymer.github.io/PATENTS.txt
*/
const $t = window.ShadowRoot && (window.ShadyCSS === void 0 || window.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ct = Symbol();
class kt {
  constructor(t, e) {
    if (e !== Ct)
      throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t;
  }
  // Note, this is a getter so that it's lazy. In practice, this means
  // stylesheets are not created until the first element instance is made.
  get styleSheet() {
    return this._styleSheet === void 0 && ($t ? (this._styleSheet = new CSSStyleSheet(), this._styleSheet.replaceSync(this.cssText)) : this._styleSheet = null), this._styleSheet;
  }
  toString() {
    return this.cssText;
  }
}
const Ge = (n) => new kt(String(n), Ct), Qe = (n) => {
  if (n instanceof kt)
    return n.cssText;
  if (typeof n == "number")
    return n;
  throw new Error(`Value passed to 'css' function must be a 'css' function result: ${n}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`);
}, _e = (n, ...t) => {
  const e = t.reduce((s, i, r) => s + Qe(i) + n[r + 1], n[0]);
  return new kt(e, Ct);
};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
(window.litElementVersions || (window.litElementVersions = [])).push("2.5.1");
const qt = {};
class Y extends ye {
  /**
   * Return the array of styles to apply to the element.
   * Override this method to integrate into a style management system.
   *
   * @nocollapse
   */
  static getStyles() {
    return this.styles;
  }
  /** @nocollapse */
  static _getUniqueStyles() {
    if (this.hasOwnProperty(JSCompiler_renameProperty("_styles", this)))
      return;
    const t = this.getStyles();
    if (Array.isArray(t)) {
      const e = (r, o) => r.reduceRight((a, h) => (
        // Note: On IE set.add() does not return the set
        Array.isArray(h) ? e(h, a) : (a.add(h), a)
      ), o), s = e(t, /* @__PURE__ */ new Set()), i = [];
      s.forEach((r) => i.unshift(r)), this._styles = i;
    } else
      this._styles = t === void 0 ? [] : [t];
    this._styles = this._styles.map((e) => {
      if (e instanceof CSSStyleSheet && !$t) {
        const s = Array.prototype.slice.call(e.cssRules).reduce((i, r) => i + r.cssText, "");
        return Ge(s);
      }
      return e;
    });
  }
  /**
   * Performs element initialization. By default this calls
   * [[`createRenderRoot`]] to create the element [[`renderRoot`]] node and
   * captures any pre-set values for registered properties.
   */
  initialize() {
    super.initialize(), this.constructor._getUniqueStyles(), this.renderRoot = this.createRenderRoot(), window.ShadowRoot && this.renderRoot instanceof window.ShadowRoot && this.adoptStyles();
  }
  /**
   * Returns the node into which the element should render and by default
   * creates and returns an open shadowRoot. Implement to customize where the
   * element's DOM is rendered. For example, to render into the element's
   * childNodes, return `this`.
   * @returns {Element|DocumentFragment} Returns a node into which to render.
   */
  createRenderRoot() {
    return this.attachShadow(this.constructor.shadowRootOptions);
  }
  /**
   * Applies styling to the element shadowRoot using the [[`styles`]]
   * property. Styling will apply using `shadowRoot.adoptedStyleSheets` where
   * available and will fallback otherwise. When Shadow DOM is polyfilled,
   * ShadyCSS scopes styles and adds them to the document. When Shadow DOM
   * is available but `adoptedStyleSheets` is not, styles are appended to the
   * end of the `shadowRoot` to [mimic spec
   * behavior](https://wicg.github.io/construct-stylesheets/#using-constructed-stylesheets).
   */
  adoptStyles() {
    const t = this.constructor._styles;
    t.length !== 0 && (window.ShadyCSS !== void 0 && !window.ShadyCSS.nativeShadow ? window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map((e) => e.cssText), this.localName) : $t ? this.renderRoot.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet) : this._needsShimAdoptedStyleSheets = !0);
  }
  connectedCallback() {
    super.connectedCallback(), this.hasUpdated && window.ShadyCSS !== void 0 && window.ShadyCSS.styleElement(this);
  }
  /**
   * Updates the element. This method reflects property values to attributes
   * and calls `render` to render DOM via lit-html. Setting properties inside
   * this method will *not* trigger another update.
   * @param _changedProperties Map of changed properties with old values
   */
  update(t) {
    const e = this.render();
    super.update(t), e !== qt && this.constructor.render(e, this.renderRoot, { scopeName: this.localName, eventContext: this }), this._needsShimAdoptedStyleSheets && (this._needsShimAdoptedStyleSheets = !1, this.constructor._styles.forEach((s) => {
      const i = document.createElement("style");
      i.textContent = s.cssText, this.renderRoot.appendChild(i);
    }));
  }
  /**
   * Invoked on each update to perform rendering tasks. This method may return
   * any value renderable by lit-html's `NodePart` - typically a
   * `TemplateResult`. Setting properties inside this method will *not* trigger
   * the element to update.
   */
  render() {
    return qt;
  }
}
Y.finalized = !0;
Y.render = Le;
Y.shadowRootOptions = { mode: "open" };
/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Wt = /* @__PURE__ */ new WeakMap(), Bt = Te((n) => (t) => {
  if (!(t instanceof Tt) || t instanceof ce || t.committer.name !== "style" || t.committer.parts.length > 1)
    throw new Error("The `styleMap` directive must be used in the style attribute and must be the only part in the attribute.");
  const { committer: e } = t, { style: s } = e.element;
  let i = Wt.get(t);
  i === void 0 && (s.cssText = e.strings.join(" "), Wt.set(t, i = /* @__PURE__ */ new Set())), i.forEach((r) => {
    r in n || (i.delete(r), r.indexOf("-") === -1 ? s[r] = null : s.removeProperty(r));
  });
  for (const r in n)
    i.add(r), r.indexOf("-") === -1 ? s[r] = n[r] : s.setProperty(r, n[r]);
}), Je = _e`
    .agent {
        pointer-events: all;
        flex-grow: 1;
    }
    .agent-container {
        z-index: 999999;
        position: absolute;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    #Clippy {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Clippy/clippy.png');
    }
    #Merlin {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Merlin/merlin.png');
    }
    #Bonzi {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Bonzi/bonzi.png');
    }
    #F1 {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/F1/f1.png');
    }
    #Genie {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Genie/genie.png');
    }
    #Genius {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Genius/genius.png');
    }
    #Links {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Links/links.png');
    }
    #Peedy {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Peedy/peedy.png');
    }
    #Rocky {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Rocky/rocky.png');
    }
    #Rover {
        background: url('https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/Rover/rover.png');
    }
`;
class I {
}
I.State = { WAITING: 1, EXITED: 0 };
class Xe {
  constructor() {
    this.active = !1, this.createCallback = (t) => {
      this.onEmptyCallback = t;
    }, this.clear = () => {
      this._queue = [];
    }, this.progressQueue = () => {
      if (!this._queue.length) {
        this.onEmptyCallback();
        return;
      }
      const t = this._queue.shift();
      this.active = !0;
      const e = this.next.bind(this);
      t && t(e);
    }, this.next = () => {
      this.active = !1, this.progressQueue();
    }, this._queue = [];
  }
  enqueue(t) {
    this._queue.push(t), this._queue.length === 1 && !this.active && this.progressQueue();
  }
}
class Ke {
  async loadAgent(t) {
    return await fetch("https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/" + t + "/agent.json").then((e) => e.json());
  }
  async loadSounds(t) {
    return await fetch("https://raw.githubusercontent.com/Towmeykaw/clippy-web-component/main/agents/" + t + "/sounds-mp3.json").then((e) => e.json());
  }
}
class Ye {
  constructor(t) {
    this.started = !1, this.exiting = !1, this.currentFrameIndex = 0, this.clippy = t, this.queue = new Xe(), this.loader = new Ke(), this.queue.createCallback(this.onQueueEmpty.bind(this));
  }
  async SetupData(t) {
    this.animations = await this.GetAgentData(t), this.preloadSounds(await this.GetSoundData(t));
  }
  GetFramesize() {
    var t;
    return (t = this.animations) === null || t === void 0 ? void 0 : t.framesize;
  }
  async GetAgentData(t) {
    return await this.loader.loadAgent(t);
  }
  async GetSoundData(t) {
    return await this.loader.loadSounds(t);
  }
  changePos(t) {
    let e = new CustomEvent("backgroundState", {
      detail: {
        pos: t
      }
    });
    this.clippy.dispatchEvent(e);
  }
  clearTimeout() {
    clearTimeout(this.loop);
  }
  getRandomAnimationName(t) {
    const e = new Array(), s = new Array();
    if (this.animations)
      for (const i of this.animations.animations)
        e.push(i.name);
    if (t) {
      for (let r = 0; r < e.length; r++) {
        const o = e[r];
        o.indexOf(t) === 0 && s.push(o);
      }
      const i = Math.floor(Math.random() * s.length);
      return s[i];
    } else {
      const i = Math.floor(Math.random() * e.length);
      return e[i];
    }
  }
  hasAnimation(t) {
    var e;
    return ((e = this.animations) === null || e === void 0 ? void 0 : e.animations.find((s) => s.name === t)) != null;
  }
  exitAnimation() {
    this.exiting = !0;
  }
  showAnimation(t, e) {
    return new Promise(() => {
      var s;
      return this.exiting = !1, this.hasAnimation(t) ? (this.currentAnimation = (s = this.animations) === null || s === void 0 ? void 0 : s.animations.find((i) => i.name === t), this.currentFrameIndex = 0, this.currentFrame = void 0, this.started || (this.step(), this.started = !0), this.endCallback = e, !0) : !1;
    });
  }
  queueAnimation(t) {
    this.hasAnimation(t) && this.queue.enqueue((e) => {
      let s = !1;
      window.setTimeout(() => {
        s || this.exitAnimation();
      }, 5e3), this.showAnimation(t, (i) => {
        i === I.State.EXITED && (s = !0, e());
      });
    });
  }
  enqueueFunction(t) {
    this.queue.enqueue(t);
  }
  showIdleAnimation(t) {
    this.showAnimation(this.getRandomAnimationName("Idle"), t);
  }
  step() {
    var t, e;
    if (!this.currentAnimation)
      return;
    const s = Math.min(this.getNextAnimationFrame(), this.currentAnimation.frames.length - 1), i = !this.currentFrame || this.currentFrameIndex !== s;
    this.currentFrameIndex = s, this.atLastFrame() && this.currentAnimation.useExitBranching || (this.currentFrame = this.currentAnimation.frames[this.currentFrameIndex]), this.draw(), this.playSound(), this.loop = setTimeout(this.step.bind(this), (e = (t = this.currentFrame) === null || t === void 0 ? void 0 : t.duration) !== null && e !== void 0 ? e : 100), this.endCallback && i && this.atLastFrame() && (this.currentAnimation.useExitBranching && !this.exiting ? this.endCallback(I.State.WAITING) : this.endCallback(I.State.EXITED));
  }
  preloadSounds(t) {
    if (this.animations)
      for (let e = 0; e < this.animations.sounds.length; e++) {
        const s = this.animations.sounds[e], i = t[Number(s)];
        i && (this.soundList == null ? this.soundList = [{ name: s, audio: new Audio(i) }] : this.soundList.push({ name: s, audio: new Audio(i) }));
      }
  }
  draw() {
    let t = [];
    this.currentFrame && (t = this.currentFrame.images || []);
    for (let e = 0; e < t.length; e++) {
      const s = t[e], i = -s[0] + "px " + -s[1] + "px";
      this.changePos(i);
    }
  }
  getNextAnimationFrame() {
    if (!this.currentAnimation || !this.currentFrame)
      return 0;
    const t = this.currentFrame, e = this.currentFrame.branching;
    if (this.exiting && t.exitBranch !== void 0)
      return t.exitBranch;
    if (e) {
      let s = Math.random() * 100;
      for (let i = 0; i < e.branches.length; i++) {
        const r = e.branches[i];
        if (s <= r.weight)
          return r.frameIndex;
        s -= r.weight;
      }
    }
    return this.currentFrameIndex + 1;
  }
  playSound() {
    var t, e;
    if (!this.currentFrame)
      return;
    const s = this.currentFrame.sound;
    if (!s)
      return;
    const i = (e = (t = this.soundList) === null || t === void 0 ? void 0 : t.find((r) => r.name === s)) === null || e === void 0 ? void 0 : e.audio;
    i && i.play();
  }
  atLastFrame() {
    return this.currentAnimation ? this.currentFrameIndex >= this.currentAnimation.frames.length - 1 : !0;
  }
  stopAnimating(t) {
    this.queue.clear(), t && this.exitAnimation();
  }
  onQueueEmpty() {
    this.showIdleAnimation((t) => {
      t === I.State.EXITED && this.onQueueEmpty();
    });
  }
}
const Ze = _e`
    .clippy-content {
        max-width: 200px;
        min-width: 120px;
        font-family: 'Microsoft Sans', sans-serif;
        font-size: 10pt;
    }
    .clippy-balloon {
        background: #ffc;
        border: 1px solid #a7a7a7;
        -webkit-border-radius: 4px;
        border-radius: 4px;
        -webkit-box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.2);
        box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.2);
        margin: 0 auto 20px;
        max-width: 200px;
        padding: 8px;
        position: relative;
    }

    .clippy-tip {
        border-left: 21px solid transparent;
        border-top: 20px solid rgba(0, 0, 0, 0.2);
        bottom: -25px;
        position: absolute;
        right: 85px;
    }
    .clippy-tip::before {
        border-left: 23px solid transparent;
        border-top: 23px solid #a7a7a7;
        bottom: 2px;
        content: '';
        position: absolute;
        right: 5px;
    }
    .clippy-tip::after {
        border-left: 21px solid transparent;
        border-top: 21px solid #ffc;
        bottom: 4px;
        content: '';
        position: absolute;
        right: 6px;
    }
`;
var ht = function(n, t, e, s) {
  var i = arguments.length, r = i < 3 ? t : s === null ? s = Object.getOwnPropertyDescriptor(t, e) : s, o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, e, s);
  else for (var a = n.length - 1; a >= 0; a--) (o = n[a]) && (r = (i < 3 ? o(r) : i > 3 ? o(t, e, r) : o(t, e)) || r);
  return i > 3 && r && Object.defineProperty(t, e, r), r;
};
let z = class extends Y {
  constructor() {
    super(...arguments), this.active = !1, this.WORD_SPEAK_TIME = 200, this.speakText = "", this.shownText = "", this.pauseWriting = !1;
  }
  static get styles() {
    return [Ze];
  }
  render() {
    return et`
            ${this.speakText !== "" ? et` <div id="balloon" class="clippy-balloon">
                      <div id="balloon-content" class="clippy-content">
                          ${this.shownText}
                      </div>
                      <div class="clippy-tip"></div>
                  </div>` : et``}
        `;
  }
  updated(t) {
    t.forEach((e, s) => {
      if (s == "speakText" && this.speak(this.speakText), s == "pauseWriting") {
        if (e == null)
          return;
        this.pauseWriting === !0 ? this.pause() : this.resume();
      }
    });
  }
  speak(t) {
    this.sayWords(t);
  }
  sayWords(t) {
    this.active = !0;
    const e = t.split(/[^\S-]/), s = this.WORD_SPEAK_TIME;
    let i = 1;
    this.addWord = () => {
      this.active && (i > e.length ? (delete this.addWord, this.active = !1) : (this.shownText = e.slice(0, i).join(" "), i++, this.loop = setTimeout(this.addWord.bind(this), s)));
    }, this.addWord();
  }
  pause() {
    clearTimeout(this.loop);
  }
  resume() {
    this.addWord && this.addWord();
  }
};
ht([
  g({ type: String })
], z.prototype, "speakText", void 0);
ht([
  g({ type: String })
], z.prototype, "shownText", void 0);
ht([
  g({ type: Boolean })
], z.prototype, "pauseWriting", void 0);
z = ht([
  ge("balloon-element")
], z);
var v = function(n, t, e, s) {
  var i = arguments.length, r = i < 3 ? t : s === null ? s = Object.getOwnPropertyDescriptor(t, e) : s, o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(n, t, e, s);
  else for (var a = n.length - 1; a >= 0; a--) (o = n[a]) && (r = (i < 3 ? o(r) : i > 3 ? o(t, e, r) : o(t, e)) || r);
  return i > 3 && r && Object.defineProperty(t, e, r), r;
};
let w = class extends Y {
  constructor() {
    super(), this.pauseWriting = !1, this.mouseDown = !1, this.backgroundPosition = {
      "background-position": "0px 0px",
      width: "0px",
      height: "0px"
    }, this.name = "Clippy", this.hide = "false", this.top = 0, this.left = 0, this.width = 0, this.height = 0, this.speakText = "", this.hideElement = () => {
      this.stop(), this.animator.showAnimation("Hide", () => {
        this.pause();
      }), setTimeout(() => {
        this.hide = "true";
      }, 300);
    }, this.dragMouseDown = (t) => {
      t.preventDefault(), this.pos3 = t.clientX, this.pos4 = t.clientY, this.mouseDown = !0;
    }, this.elementDrag = (t) => {
      t.preventDefault(), this.mouseDown && (this.pos1 = this.pos3 - t.clientX, this.pos2 = this.pos4 - t.clientY, this.pos3 = t.clientX, this.pos4 = t.clientY, this.top = this.top - this.pos2, this.left = this.left - this.pos1);
    }, this.closeDragElement = () => {
      this.mouseDown = !1;
    }, this.pos1 = this.pos2 = this.pos3 = this.pos4 = 0, this.agentType = this.name, document.onmouseup = this.closeDragElement, this.animator = new Ye(this), this.animator.SetupData(this.agentType).then(() => {
      let t = this.animator.GetFramesize();
      t && (this.width = t[0], this.height = t[1]), this.hide == "false" && this.showElement();
    }), this.addEventListener("backgroundState", (t) => {
      this.backgroundPosition = {
        "background-position": t.detail.pos,
        width: this.width + "px",
        height: this.height + "px"
      };
    }, !1);
  }
  static get styles() {
    return [Je];
  }
  render() {
    let t = { top: this.top + "px", left: this.left + "px" };
    return et`
            <div
                id="clippy-agent"
                class="agent-container"
                style=${Bt(t)}
                ?hidden=${this.hide === "true"}
            >
                <balloon-element
                    .speakText=${this.speakText}
                    .pauseWriting=${this.pauseWriting}
                >
                </balloon-element>
                <div
                    class="agent"
                    id=${this.agentType}
                    style=${Bt(this.backgroundPosition)}
                    @dblclick="${this.onDoubleClick}"
                    @mousedown="${this.dragMouseDown}"
                    @mousemove="${this.elementDrag}"
                ></div>
            </div>
        `;
  }
  updated(t) {
    t.forEach((e, s) => {
      s == "hide" && this.animator.hasAnimation("Show") && (this.hide == "true" ? this.hideElement() : this.hide == "false" && this.showElement());
    });
  }
  speak(t) {
    this.speakText = t;
  }
  hideBalloon() {
    this.speakText = "";
  }
  animateElement() {
    const t = this.animator.getRandomAnimationName();
    if (t.indexOf("Idle") === 0)
      return this.animateElement();
    this.animator.queueAnimation(t);
  }
  queueAnimation(t) {
    this.animator.queueAnimation(t);
  }
  onQueueEmpty() {
    this.animator.showIdleAnimation((t) => {
      t === I.State.EXITED && this.onQueueEmpty();
    });
  }
  stop() {
    this.animator.stopAnimating(!0), this.hideBalloon();
  }
  showElement() {
    this.resume(), this.animator.queueAnimation("Show"), this.hide = "false";
  }
  pause() {
    this.animator.clearTimeout(), this.pauseWriting = !0;
  }
  resume() {
    this.animator.step(), this.pauseWriting = !1;
  }
  onDoubleClick() {
    var t;
    (t = this.animator) === null || t === void 0 || t.stopAnimating(!1), this.animateElement();
  }
};
v([
  g({ type: Object })
], w.prototype, "backgroundPosition", void 0);
v([
  g({ type: String })
], w.prototype, "name", void 0);
v([
  g({ type: String })
], w.prototype, "hide", void 0);
v([
  g({ type: Number })
], w.prototype, "top", void 0);
v([
  g({ type: Number })
], w.prototype, "left", void 0);
v([
  g({ type: Number })
], w.prototype, "width", void 0);
v([
  g({ type: Number })
], w.prototype, "height", void 0);
v([
  g({ type: String })
], w.prototype, "speakText", void 0);
w = v([
  ge("clippy-element")
], w);
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, Nt = st.ShadowRoot && (st.ShadyCSS === void 0 || st.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ot = Symbol(), zt = /* @__PURE__ */ new WeakMap();
let we = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== Ot) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Nt && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = zt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && zt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ts = (n) => new we(typeof n == "string" ? n : n + "", void 0, Ot), Rt = (n, ...t) => {
  const e = n.length === 1 ? n[0] : t.reduce((s, i, r) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[r + 1], n[0]);
  return new we(e, n, Ot);
}, es = (n, t) => {
  if (Nt) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = st.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, n.appendChild(s);
  }
}, Gt = Nt ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return ts(e);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ss, defineProperty: is, getOwnPropertyDescriptor: ns, getOwnPropertyNames: rs, getOwnPropertySymbols: os, getPrototypeOf: as } = Object, x = globalThis, Qt = x.trustedTypes, hs = Qt ? Qt.emptyScript : "", mt = x.reactiveElementPolyfillSupport, H = (n, t) => n, nt = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? hs : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, t) {
  let e = n;
  switch (t) {
    case Boolean:
      e = n !== null;
      break;
    case Number:
      e = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(n);
      } catch {
        e = null;
      }
  }
  return e;
} }, Ut = (n, t) => !ss(n, t), Jt = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: Ut };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), x.litPropertyMetadata ?? (x.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
class R extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Jt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && is(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: r } = ns(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get() {
      return i == null ? void 0 : i.call(this);
    }, set(o) {
      const a = i == null ? void 0 : i.call(this);
      r.call(this, o), this.requestUpdate(t, a, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Jt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(H("elementProperties"))) return;
    const t = as(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(H("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(H("properties"))) {
      const e = this.properties, s = [...rs(e), ...os(e)];
      for (const i of s) this.createProperty(i, e[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, i] of e) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const i = this._$Eu(e, s);
      i !== void 0 && this._$Eh.set(i, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const i of s) e.unshift(Gt(i));
    } else t !== void 0 && e.push(Gt(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return es(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostConnected) == null ? void 0 : s.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostDisconnected) == null ? void 0 : s.call(e);
    });
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$EC(t, e) {
    var r;
    const s = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, s);
    if (i !== void 0 && s.reflect === !0) {
      const o = (((r = s.converter) == null ? void 0 : r.toAttribute) !== void 0 ? s.converter : nt).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const o = s.getPropertyOptions(i), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((r = o.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? o.converter : nt;
      this._$Em = i, this[i] = a.fromAttribute(e, o.type), this._$Em = null;
    }
  }
  requestUpdate(t, e, s) {
    if (t !== void 0) {
      if (s ?? (s = this.constructor.getPropertyOptions(t)), !(s.hasChanged ?? Ut)(this[t], e)) return;
      this.P(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$ET());
  }
  P(t, e, s) {
    this._$AL.has(t) || this._$AL.set(t, e), s.reflect === !0 && this._$Em !== t && (this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Set())).add(t);
  }
  async _$ET() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [r, o] of i) o.wrapped !== !0 || this._$AL.has(r) || this[r] === void 0 || this.P(r, this[r], o);
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((i) => {
        var r;
        return (r = i.hostUpdate) == null ? void 0 : r.call(i);
      }), this.update(e)) : this._$EU();
    } catch (i) {
      throw t = !1, this._$EU(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostUpdated) == null ? void 0 : i.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EU() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Ej && (this._$Ej = this._$Ej.forEach((e) => this._$EC(e, this[e]))), this._$EU();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
}
R.elementStyles = [], R.shadowRootOptions = { mode: "open" }, R[H("elementProperties")] = /* @__PURE__ */ new Map(), R[H("finalized")] = /* @__PURE__ */ new Map(), mt == null || mt({ ReactiveElement: R }), (x.reactiveElementVersions ?? (x.reactiveElementVersions = [])).push("2.0.4");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const L = globalThis, rt = L.trustedTypes, Xt = rt ? rt.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, be = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, Se = "?" + $, ls = `<${Se}>`, k = document, G = () => k.createComment(""), Q = (n) => n === null || typeof n != "object" && typeof n != "function", ve = Array.isArray, cs = (n) => ve(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", yt = `[ 	
\f\r]`, D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Kt = /-->/g, Yt = />/g, P = RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Zt = /'/g, te = /"/g, Ae = /^(?:script|style|textarea|title)$/i, ds = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), q = ds(1), M = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), ee = /* @__PURE__ */ new WeakMap(), T = k.createTreeWalker(k, 129);
function $e(n, t) {
  if (!Array.isArray(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Xt !== void 0 ? Xt.createHTML(t) : t;
}
const ps = (n, t) => {
  const e = n.length - 1, s = [];
  let i, r = t === 2 ? "<svg>" : "", o = D;
  for (let a = 0; a < e; a++) {
    const h = n[a];
    let c, d, l = -1, p = 0;
    for (; p < h.length && (o.lastIndex = p, d = o.exec(h), d !== null); ) p = o.lastIndex, o === D ? d[1] === "!--" ? o = Kt : d[1] !== void 0 ? o = Yt : d[2] !== void 0 ? (Ae.test(d[2]) && (i = RegExp("</" + d[2], "g")), o = P) : d[3] !== void 0 && (o = P) : o === P ? d[0] === ">" ? (o = i ?? D, l = -1) : d[1] === void 0 ? l = -2 : (l = o.lastIndex - d[2].length, c = d[1], o = d[3] === void 0 ? P : d[3] === '"' ? te : Zt) : o === te || o === Zt ? o = P : o === Kt || o === Yt ? o = D : (o = P, i = void 0);
    const f = o === P && n[a + 1].startsWith("/>") ? " " : "";
    r += o === D ? h + ls : l >= 0 ? (s.push(c), h.slice(0, l) + be + h.slice(l) + $ + f) : h + $ + (l === -2 ? a : f);
  }
  return [$e(n, r + (n[e] || "<?>") + (t === 2 ? "</svg>" : "")), s];
};
class J {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let r = 0, o = 0;
    const a = t.length - 1, h = this.parts, [c, d] = ps(t, e);
    if (this.el = J.createElement(c, s), T.currentNode = this.el.content, e === 2) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (i = T.nextNode()) !== null && h.length < a; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const l of i.getAttributeNames()) if (l.endsWith(be)) {
          const p = d[o++], f = i.getAttribute(l).split($), m = /([.?@])?(.*)/.exec(p);
          h.push({ type: 1, index: r, name: m[2], strings: f, ctor: m[1] === "." ? fs : m[1] === "?" ? ms : m[1] === "@" ? ys : lt }), i.removeAttribute(l);
        } else l.startsWith($) && (h.push({ type: 6, index: r }), i.removeAttribute(l));
        if (Ae.test(i.tagName)) {
          const l = i.textContent.split($), p = l.length - 1;
          if (p > 0) {
            i.textContent = rt ? rt.emptyScript : "";
            for (let f = 0; f < p; f++) i.append(l[f], G()), T.nextNode(), h.push({ type: 2, index: ++r });
            i.append(l[p], G());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Se) h.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = i.data.indexOf($, l + 1)) !== -1; ) h.push({ type: 7, index: r }), l += $.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const s = k.createElement("template");
    return s.innerHTML = t, s;
  }
}
function V(n, t, e = n, s) {
  var o, a;
  if (t === M) return t;
  let i = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const r = Q(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== r && ((a = i == null ? void 0 : i._$AO) == null || a.call(i, !1), r === void 0 ? i = void 0 : (i = new r(n), i._$AT(n, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = V(n, i._$AS(n, t.values), i, s)), t;
}
class us {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? k).importNode(e, !0);
    T.currentNode = i;
    let r = T.nextNode(), o = 0, a = 0, h = s[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let c;
        h.type === 2 ? c = new Z(r, r.nextSibling, this, t) : h.type === 1 ? c = new h.ctor(r, h.name, h.strings, this, t) : h.type === 6 && (c = new gs(r, this, t)), this._$AV.push(c), h = s[++a];
      }
      o !== (h == null ? void 0 : h.index) && (r = T.nextNode(), o++);
    }
    return T.currentNode = k, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class Z {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = V(this, t, e), Q(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== M && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : cs(t) ? this.k(t) : this._(t);
  }
  S(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.S(t));
  }
  _(t) {
    this._$AH !== u && Q(this._$AH) ? this._$AA.nextSibling.data = t : this.T(k.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = J.createElement($e(s.h, s.h[0]), this.options)), s);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === i) this._$AH.p(e);
    else {
      const o = new us(i, this), a = o.u(this.options);
      o.p(e), this.T(a), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = ee.get(t.strings);
    return e === void 0 && ee.set(t.strings, e = new J(t)), e;
  }
  k(t) {
    ve(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const r of t) i === e.length ? e.push(s = new Z(this.S(G()), this.S(G()), this, this.options)) : s = e[i], s._$AI(r), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t && t !== this._$AB; ) {
      const i = t.nextSibling;
      t.remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class lt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = u;
  }
  _$AI(t, e = this, s, i) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = V(this, t, e, 0), o = !Q(t) || t !== this._$AH && t !== M, o && (this._$AH = t);
    else {
      const a = t;
      let h, c;
      for (t = r[0], h = 0; h < r.length - 1; h++) c = V(this, a[s + h], e, h), c === M && (c = this._$AH[h]), o || (o = !Q(c) || c !== this._$AH[h]), c === u ? t = u : t !== u && (t += (c ?? "") + r[h + 1]), this._$AH[h] = c;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class fs extends lt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class ms extends lt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class ys extends lt {
  constructor(t, e, s, i, r) {
    super(t, e, s, i, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = V(this, t, e, 0) ?? u) === M) return;
    const s = this._$AH, i = t === u && s !== u || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, r = t !== u && (s === u || i);
    i && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class gs {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    V(this, t);
  }
}
const gt = L.litHtmlPolyfillSupport;
gt == null || gt(J, Z), (L.litHtmlVersions ?? (L.litHtmlVersions = [])).push("3.1.4");
const _s = (n, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new Z(t.insertBefore(G(), r), r, void 0, e ?? {});
  }
  return i._$AI(n), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class C extends R {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = _s(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return M;
  }
}
var se;
C._$litElement$ = !0, C.finalized = !0, (se = globalThis.litElementHydrateSupport) == null || se.call(globalThis, { LitElement: C });
const _t = globalThis.litElementPolyfillSupport;
_t == null || _t({ LitElement: C });
(globalThis.litElementVersions ?? (globalThis.litElementVersions = [])).push("4.0.6");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const It = (n) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(n, t);
  }) : customElements.define(n, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ws = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: Ut }, bs = (n = ws, t, e) => {
  const { kind: s, metadata: i } = e;
  let r = globalThis.litPropertyMetadata.get(i);
  if (r === void 0 && globalThis.litPropertyMetadata.set(i, r = /* @__PURE__ */ new Map()), r.set(e.name, n), s === "accessor") {
    const { name: o } = e;
    return { set(a) {
      const h = t.get.call(this);
      t.set.call(this, a), this.requestUpdate(o, h, n);
    }, init(a) {
      return a !== void 0 && this.P(o, void 0, n), a;
    } };
  }
  if (s === "setter") {
    const { name: o } = e;
    return function(a) {
      const h = this[o];
      t.call(this, a), this.requestUpdate(o, h, n);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function tt(n) {
  return (t, e) => typeof e == "object" ? bs(n, t, e) : ((s, i, r) => {
    const o = i.hasOwnProperty(r);
    return i.constructor.createProperty(r, o ? { ...s, wrapped: !0 } : s), o ? Object.getOwnPropertyDescriptor(i, r) : void 0;
  })(n, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ss(n) {
  return tt({ ...n, state: !0, attribute: !1 });
}
var vs = Object.defineProperty, As = Object.getOwnPropertyDescriptor, Mt = (n, t, e, s) => {
  for (var i = s > 1 ? void 0 : s ? As(t, e) : t, r = n.length - 1, o; r >= 0; r--)
    (o = n[r]) && (i = (s ? o(t, e, i) : o(i)) || i);
  return s && i && vs(t, e, i), i;
};
let X = class extends C {
  constructor() {
    super(...arguments), this.productId = -1, this.isVisible = !0;
  }
  _doPurchase() {
    this.dispatchEvent(new CustomEvent("purchase", { detail: { productId: this.productId } }));
  }
  render() {
    return q`
      <h1>Product details</h1>
      <p>
        Product ID: ${this.productId} <br>
        is product visible: ${this.isVisible} <br>
      </p>
      <p>
        slot: container <br>
        <slot name="container"></slot>
      </p>
      <button @click=${this._doPurchase}>Buy now</button>
    `;
  }
};
X.styles = Rt`
    :host {
      display: block;
      background-color: var(--background-color, white);
    }
    h1 {
      color: var(--header-color, black);
      margin:0;
    }
    p {
      color: var(--text-color, black);
    }
  `;
Mt([
  tt({ type: Number, attribute: "product-id" })
], X.prototype, "productId", 2);
Mt([
  tt({ type: Boolean, attribute: "is-visible" })
], X.prototype, "isVisible", 2);
X = Mt([
  It("catalog-item")
], X);
var $s = Object.defineProperty, xs = Object.getOwnPropertyDescriptor, Vt = (n, t, e, s) => {
  for (var i = s > 1 ? void 0 : s ? xs(t, e) : t, r = n.length - 1, o; r >= 0; r--)
    (o = n[r]) && (i = (s ? o(t, e, i) : o(i)) || i);
  return s && i && $s(t, e, i), i;
};
let K = class extends C {
  constructor() {
    super(...arguments), this.productIds = "1,2,3", this.purchases = [], this.handlePurchase = (n) => {
      this.purchases.push(n.detail.productId), this.requestUpdate();
    };
  }
  isVisible(n) {
    return Number(n) % 5 < 3;
  }
  render() {
    return q`
      <h1>Product overview</h1>
      <ul>
        ${this.productIds.split(",").map((n) => q`<li>
            <catalog-item product-id="${Number(n)}" @purchase=${this.handlePurchase} ?is-visible=${this.isVisible(n)}>
              ${Number(n) % 2 === 1 ? q`<div slot="container">Uneven</div>` : u}
            </catalog-item>
          </li>`)}
      </ul>
      <h2>Purchased items: ${this.purchases.join(", ")}</h2>
    `;
  }
};
K.styles = Rt`
    :host {
      display: block;
      background-color: var(--background-color, white);
    }
    h1 {
      color: var(--header-color, black);
    }
    ul {
      margin: 0;
      font-size: 0.8rem;
      display: flex;
      flex-direction: row;
      gap: 2em;
      list-style: none;
      padding: 0;
    }
    li {
      border: 1px solid var(--border-color, red);
      padding: 1em;
    }
  `;
Vt([
  tt({ attribute: "product-ids" })
], K.prototype, "productIds", 2);
Vt([
  Ss()
], K.prototype, "purchases", 2);
K = Vt([
  It("catalog-overview")
], K);
var Es = Object.defineProperty, Ps = Object.getOwnPropertyDescriptor, xe = (n, t, e, s) => {
  for (var i = s > 1 ? void 0 : s ? Ps(t, e) : t, r = n.length - 1, o; r >= 0; r--)
    (o = n[r]) && (i = (s ? o(t, e, i) : o(i)) || i);
  return s && i && Es(t, e, i), i;
};
let ot = class extends C {
  constructor() {
    super(...arguments), this.type = "wonderful";
  }
  fire() {
    this.dispatchEvent(new Event("🎁"));
  }
  fire2() {
    this.dispatchEvent(new Event("💣"));
  }
  render() {
    return q`<p>Hello ${this.type} world</p><p><button @click=${this.fire}>👆</button><button @click=${this.fire2}>👇</button></p>`;
  }
};
ot.styles = Rt`
    :host {
      display: block;
      font-size: 2em;
      padding: 1em;
      background-color: var(--background-color, white);
    }
    p {
      color: var(--text-color, black);
    }
  `;
xe([
  tt()
], ot.prototype, "type", 2);
ot = xe([
  It("hello-world")
], ot);
export {
  X as CatalogItem,
  K as CatalogOverview,
  ot as HelloWorld
};
