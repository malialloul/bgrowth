/* Martly components — built from the React source in the design system (components/src), rendered to HTML strings for the prototype. */
var Martly = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // shims/react-html.js
  var require_react_html = __commonJS({
    "shims/react-html.js"(exports, module) {
      var VOID = { input: 1, img: 1, br: 1, hr: 1, meta: 1, link: 1 };
      var UNITLESS = /* @__PURE__ */ new Set(["lineHeight", "opacity", "zIndex", "flex", "flexGrow", "flexShrink", "fontWeight", "order"]);
      var NAME = { className: "class", htmlFor: "for", tabIndex: "tabindex", readOnly: "readonly", maxLength: "maxlength", autoComplete: "autocomplete", inputMode: "inputmode", colSpan: "colspan" };
      var Fragment = { fragment: true };
      var css = (o) => typeof o === "string" ? o : Object.entries(o).filter(([, v]) => v != null && v !== "").map(([k, v]) => k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()) + ":" + (typeof v === "number" && !UNITLESS.has(k) ? v + "px" : v)).join(";");
      var flat = (k) => k.flat(Infinity).filter((x) => x != null && x !== false && x !== true && x !== "").join("");
      function createElement(tag, props, ...kids) {
        props = props || {};
        if (typeof tag === "function") {
          const p = { ...props };
          delete p.key;
          delete p.ref;
          if (kids.length) p.children = kids.length === 1 ? kids[0] : kids;
          return tag(p);
        }
        const children = kids.length ? kids : props.children != null ? [props.children] : [];
        if (tag === Fragment) return flat(children);
        let s = "<" + tag, inner = null;
        for (const k in props) {
          let v = props[k], n = NAME[k] || k;
          if (k === "key" || k === "ref" || k === "children" || typeof v === "function" || v == null) continue;
          if (k === "dangerouslySetInnerHTML") {
            inner = v && v.__html;
            continue;
          }
          if (k === "__raw") {
            if (v) s += " " + v;
            continue;
          }
          if (k === "defaultValue") {
            if (tag === "textarea") {
              inner = v == null ? null : String(v);
              continue;
            }
            if (tag === "select") continue;
            n = "value";
          }
          if (k === "defaultChecked") n = "checked";
          if (k === "style") {
            v = css(v);
            if (!v) continue;
          }
          if (typeof v === "boolean" && k.startsWith("aria-")) v = String(v);
          if (v == null || v === false) continue;
          s += " " + n + (v === true ? "" : '="' + String(v).replace(/"/g, "&quot;") + '"');
        }
        s += ">";
        if (VOID[tag]) return s;
        return s + (inner != null ? inner : "") + flat(children) + "</" + tag + ">";
      }
      module.exports = { createElement, Fragment, __martlyHTML: true };
    }
  });

  // src/index.js
  var src_exports = {};
  __export(src_exports, {
    Avatar: () => Avatar,
    Badge: () => Badge,
    Button: () => Button,
    Card: () => Card,
    Checkbox: () => Checkbox,
    Chip: () => Chip,
    ColorPicker: () => ColorPicker,
    ColorSwatch: () => ColorSwatch,
    ConfirmDialog: () => ConfirmDialog,
    CountBubble: () => CountBubble,
    EmptyState: () => EmptyState,
    Field: () => Field,
    FilterBar: () => FilterBar,
    Icon: () => Icon,
    IconButton: () => IconButton,
    Input: () => Input,
    KeyValue: () => KeyValue,
    Note: () => Note,
    OptionCard: () => OptionCard,
    QuantityStepper: () => QuantityStepper,
    Segmented: () => Segmented,
    Select: () => Select,
    SelectField: () => SelectField,
    Sheet: () => Sheet,
    SizePicker: () => SizePicker,
    Skeleton: () => Skeleton,
    Switch: () => Switch,
    TabPanel: () => TabPanel,
    Tabs: () => Tabs,
    TextArea: () => TextArea,
    TextAreaField: () => TextAreaField,
    TextField: () => TextField,
    Toast: () => Toast,
    icons: () => ICONS
  });

  // src/Icon.jsx
  var import_react2 = __toESM(require_react_html());

  // src/icons.js
  var ICONS = {
    "receipt": '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    "scan": '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10M12 7v10M16 7v10"/>',
    "utensils": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    "cart": '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    "bag": '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    "health": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    "laptop": '<rect width="18" height="12" x="3" y="4" rx="2"/><path d="M2 20h20"/>',
    "sofa": '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2M20 18v2"/>',
    "hammer": '<path d="m15 12-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 6.4 20 4"/><path d="m20.5 9.5-6-6-3 3 6 6Z"/>',
    "car": '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    "gift": '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    "book": '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    "dumbbell": '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
    "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    "paw": '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.05Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
    "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    "warehouse": '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12M6 14h12"/><rect width="12" height="12" x="6" y="10"/>',
    "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    "thumb": '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
    "thumbdown": '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
    "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "filter": '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
    "home": '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "flame": '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    "bell": '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    "bookmark": '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    "share": '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    "phone": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    "wa": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10c0 3 2 5 5 5l1-1.5-2-1-1 1c-.8-.3-1.6-1.1-2-2l1-1-1-2Z"/>',
    "msg": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "inbox": '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "minus": '<path d="M5 12h14"/>',
    "x": '<path d="M18 6 6 18M6 6l12 12"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "lock": '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "key": '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2M17 6l3 3M14 9l2 2"/>',
    "right": '<path d="m9 18 6-6-6-6"/>',
    "left": '<path d="m15 18-6-6 6-6"/>',
    "down": '<path d="m6 9 6 6 6-6"/>',
    "up": '<path d="m18 15-6-6-6 6"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    "monitor": '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    "sliders": '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    "store": '<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20v3a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0Z"/>',
    "chart": '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    "verified": '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    "flag": '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    "trash": '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    "edit": '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    "image": '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    "video": '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    "text": '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    "download": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    "print": '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    "qr": '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M17 17h4v4h-4z"/>',
    "refresh": '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5"/>',
    "upload": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    "logout": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    "truck": '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    "tag": '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1"/>',
    "eye": '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    "ban": '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    "mute": '<path d="M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6"/>',
    "at": '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>',
    "userplus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    "cal": '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    "pause": '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    "grid": '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    "copy": '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    "coffee": '<path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    "shirt": '<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.2a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/>',
    "camera": '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>',
    "scissors": '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    "cake": '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3"/>',
    "send": '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    "alert": '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4M12 17h.01"/>',
    "merge": '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
    "percent": '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    "box": '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    "locate": '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    "layout": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    "play": '<path d="m6 3 14 9-14 9V3z" fill="currentColor"/>',
    "more": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    "lang": '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    "zip": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'
  };

  // src/env.js
  var import_react = __toESM(require_react_html());
  var HTML = !!import_react.default.__martlyHTML;
  var EMPTY = HTML ? "" : null;
  var safe = (v) => HTML ? String(v != null ? v : "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]) : v;
  var rawAttrs = (attrs) => HTML && attrs ? { __raw: attrs } : {};

  // src/utils.js
  var cx = (...a) => a.flat().filter((x) => x && x !== true).join(" ");
  var has = (v) => v != null && v !== false && v !== "";
  var dataAttrs = (data) => {
    const a = {};
    if (data) for (const k in data) a["data-" + k] = data[k];
    return a;
  };
  function rootProps(p, own = []) {
    const a = {};
    for (const k in p) {
      if (own.includes(k) || k === "cls" || k === "data" || k === "action" || k === "attrs" || k === "children") continue;
      a[k] = p[k];
    }
    if (has(p.action) && !own.includes("action")) a["data-a"] = p.action;
    Object.assign(a, dataAttrs(p.data), rawAttrs(p.attrs));
    return a;
  }

  // src/Icon.jsx
  function Icon(props) {
    const p = typeof props === "string" ? { name: props } : props;
    const size = p.size === "sm" ? "s" : p.size === "lg" ? "l" : "";
    return /* @__PURE__ */ import_react2.default.createElement(
      "svg",
      {
        ...rootProps(p, ["name", "size", "flip"]),
        className: cx("i", size, p.flip && "flip", p.cls),
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        dangerouslySetInnerHTML: { __html: ICONS[p.name] || "" }
      }
    );
  }
  var iconNode = (icon, size) => icon == null || icon === false || icon === "" ? null : typeof icon === "string" && icon[0] !== "<" ? /* @__PURE__ */ import_react2.default.createElement(Icon, { name: icon, size }) : icon;

  // src/Button.jsx
  var import_react3 = __toESM(require_react_html());
  function Button(p) {
    const size = p.size || "md", is = size === "sm" ? "sm" : "md";
    const Tag = p.as || (p.href != null ? "a" : "button");
    return /* @__PURE__ */ import_react3.default.createElement(
      Tag,
      {
        ...rootProps(p, ["label", "icon", "iconEnd", "variant", "size", "block", "disabled", "as"]),
        className: cx("btn", p.variant && p.variant !== "default" && p.variant, size !== "md" && size, p.block && "block", p.cls),
        disabled: p.disabled ? true : void 0
      },
      iconNode(p.icon, is),
      p.label,
      p.children,
      iconNode(p.iconEnd, is)
    );
  }
  function IconButton(p) {
    const Tag = p.href != null ? "a" : "button";
    return /* @__PURE__ */ import_react3.default.createElement(
      Tag,
      {
        ...rootProps(p, ["icon", "label", "disabled"]),
        className: cx("ib", p.cls),
        "aria-label": p.label != null && p.label !== "" ? p.label : void 0,
        disabled: p.disabled ? true : void 0
      },
      iconNode(p.icon),
      p.children
    );
  }

  // src/Badge.jsx
  var import_react4 = __toESM(require_react_html());
  var CLASS = { group: "dbadge" };
  function Badge(p) {
    const Tag = p.as || "span";
    return /* @__PURE__ */ import_react4.default.createElement(Tag, { ...rootProps(p, ["label", "icon", "variant", "as"]), className: cx("badge", p.variant && (CLASS[p.variant] || p.variant), p.cls) }, iconNode(p.icon, "sm"), p.label, p.children);
  }
  function Chip(p) {
    const Tag = p.as || (p.href != null ? "a" : "button");
    return /* @__PURE__ */ import_react4.default.createElement(Tag, { ...rootProps(p, ["label", "icon", "active", "as"]), className: cx("chip", p.active && "on", p.cls) }, iconNode(p.icon, "sm"), p.label, p.children);
  }
  function CountBubble(p) {
    return /* @__PURE__ */ import_react4.default.createElement("span", { ...rootProps(p, ["count"]), className: cx("cnt", p.cls) }, p.count);
  }

  // src/Card.jsx
  var import_react5 = __toESM(require_react_html());
  function Card(p) {
    const Tag = p.as || "div";
    const H = "h" + ([2, 3, 4].includes(+p.level) ? +p.level : 3);
    return /* @__PURE__ */ import_react5.default.createElement(
      Tag,
      {
        ...rootProps(p, ["title", "description", "pad", "layout", "section", "variant", "as", "level"]),
        className: cx("card", p.pad && "pad", p.layout, p.section && "sec", p.variant && p.variant !== "default" && p.variant, p.cls)
      },
      has(p.title) && /* @__PURE__ */ import_react5.default.createElement(H, { className: "ctitle" }, p.title),
      has(p.description) && /* @__PURE__ */ import_react5.default.createElement("p", { className: "muted sm" }, p.description),
      p.children
    );
  }
  function KeyValue(p) {
    return /* @__PURE__ */ import_react5.default.createElement("dl", { ...rootProps(p, ["items"]), className: cx("kv", p.cls) }, p.items ? p.items.map(([k, v], i) => /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, { key: i }, /* @__PURE__ */ import_react5.default.createElement("dt", null, k), /* @__PURE__ */ import_react5.default.createElement("dd", null, v))) : p.children);
  }

  // src/Field.jsx
  var import_react6 = __toESM(require_react_html());
  function Field(p) {
    const Tag = p.as || "label";
    return /* @__PURE__ */ import_react6.default.createElement(Tag, { ...rootProps(p, ["label", "hint", "as"]), className: cx("field", p.cls) }, has(p.label) && /* @__PURE__ */ import_react6.default.createElement("span", null, p.label), p.children, has(p.hint) && /* @__PURE__ */ import_react6.default.createElement("span", { className: "ohint" }, p.hint));
  }
  function Input(p) {
    return /* @__PURE__ */ import_react6.default.createElement("input", { ...rootProps(p, ["invalid"]), className: cx("inp", p.cls), "aria-invalid": p.invalid ? "true" : void 0 });
  }
  function TextArea(p) {
    return /* @__PURE__ */ import_react6.default.createElement("textarea", { ...rootProps(p, ["value"]), className: cx("inp", p.cls), defaultValue: has(p.value) ? p.value : void 0 });
  }
  function Select(p) {
    const opt = (o) => /* @__PURE__ */ import_react6.default.createElement("option", { key: o.value, value: o.value, selected: HTML && String(o.value) === String(p.value) ? true : void 0 }, o.label);
    return /* @__PURE__ */ import_react6.default.createElement(
      "select",
      {
        ...rootProps(p, ["options", "value", "placeholder"]),
        className: cx("inp", p.cls),
        defaultValue: p.options && has(p.value) && !HTML ? p.value : void 0
      },
      p.options ? [
        has(p.placeholder) ? /* @__PURE__ */ import_react6.default.createElement("option", { key: "", value: "" }, p.placeholder) : null,
        ...p.options.map((o) => o.options ? /* @__PURE__ */ import_react6.default.createElement("optgroup", { key: o.group, label: o.group }, o.options.map(opt)) : opt(o))
      ] : p.children
    );
  }
  var split = (p, keys) => {
    const f = {}, c = {};
    for (const k in p) (keys.includes(k) ? f : c)[k] = p[k];
    return [f, c];
  };
  var FIELD = ["label", "hint", "fieldCls"];
  function TextField(p) {
    const [f, c] = split(p, FIELD);
    return /* @__PURE__ */ import_react6.default.createElement(Field, { label: f.label, hint: f.hint, cls: f.fieldCls }, /* @__PURE__ */ import_react6.default.createElement(Input, { ...c }));
  }
  function TextAreaField(p) {
    const [f, c] = split(p, FIELD);
    return /* @__PURE__ */ import_react6.default.createElement(Field, { label: f.label, hint: f.hint, cls: f.fieldCls }, /* @__PURE__ */ import_react6.default.createElement(TextArea, { ...c }));
  }
  function SelectField(p) {
    const [f, c] = split(p, FIELD);
    return /* @__PURE__ */ import_react6.default.createElement(Field, { label: f.label, hint: f.hint, cls: f.fieldCls }, /* @__PURE__ */ import_react6.default.createElement(Select, { ...c }));
  }

  // src/Choice.jsx
  var import_react7 = __toESM(require_react_html());
  function Checkbox(p) {
    const ip = p.input ? rootProps(p.input) : {};
    const state = p.onChange ? { checked: !!p.checked, onChange: (e) => p.onChange(e.target.checked) } : { defaultChecked: !!p.checked };
    return /* @__PURE__ */ import_react7.default.createElement("label", { ...rootProps(p, ["label", "hint", "checked", "disabled", "id", "input", "onChange"]), className: cx("chk", p.cls) }, /* @__PURE__ */ import_react7.default.createElement("input", { type: "checkbox", id: p.id, ...state, disabled: p.disabled ? true : void 0, ...ip }), /* @__PURE__ */ import_react7.default.createElement("span", null, p.label, has(p.hint) && /* @__PURE__ */ import_react7.default.createElement("span", { className: "muted sm", style: { display: "block" } }, p.hint), p.children));
  }
  function Switch(p) {
    return /* @__PURE__ */ import_react7.default.createElement(
      "button",
      {
        ...rootProps(p, ["on", "label", "variant", "onChange"]),
        className: cx("sw", p.variant, p.cls, p.on && "on"),
        role: "switch",
        "aria-checked": String(!!p.on),
        "aria-label": has(p.label) ? p.label : void 0,
        onClick: p.onChange ? () => p.onChange(!p.on) : p.onClick
      },
      /* @__PURE__ */ import_react7.default.createElement("span", null)
    );
  }
  function Segmented(p) {
    return /* @__PURE__ */ import_react7.default.createElement("div", { ...rootProps(p, ["options", "value", "itemAttrs", "itemData", "action", "onChange"]), className: cx("seg", p.cls), role: "group" }, p.options.map((o) => {
      const on = String(p.value) === String(o.value);
      return /* @__PURE__ */ import_react7.default.createElement(
        "button",
        {
          key: o.value,
          className: on ? "on" : void 0,
          "aria-pressed": String(on),
          "data-a": p.action,
          "data-v": o.value,
          ...dataAttrs(p.itemData),
          ...rawAttrs(p.itemAttrs),
          onClick: p.onChange ? () => p.onChange(o.value) : void 0
        },
        o.label
      );
    }));
  }
  function Tabs(p) {
    const tablist = has(p.panel);
    const Tag = p.as || (tablist ? "div" : "nav");
    const go = (id) => () => {
      const el = typeof document !== "undefined" && document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const keys = (e) => {
      const all = [...e.currentTarget.querySelectorAll('[role="tab"]')], i = all.indexOf(e.target);
      if (i < 0) return;
      const rtl = typeof document !== "undefined" && document.dir === "rtl";
      const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      const j = e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : step != null ? (i + step + all.length) % all.length : -1;
      if (j < 0) return;
      e.preventDefault();
      all[j].focus();
      all[j].click();
    };
    return /* @__PURE__ */ import_react7.default.createElement(
      Tag,
      {
        ...rootProps(p, ["items", "as", "sticky", "panel"]),
        className: cx("tabs", p.sticky && "sticky", p.cls),
        role: tablist ? "tablist" : void 0,
        onKeyDown: tablist ? keys : void 0
      },
      p.items.map((t, i) => {
        const T = t.href != null ? "a" : "button";
        const tab = tablist ? { role: "tab", "aria-selected": String(!!t.active), "aria-controls": p.panel, tabIndex: t.active ? 0 : -1 } : {};
        return /* @__PURE__ */ import_react7.default.createElement(
          T,
          {
            key: i,
            className: t.active ? "on" : void 0,
            href: t.href,
            "data-a": t.target != null ? "jump" : t.action,
            "data-v": t.target,
            "aria-current": !tablist && t.active && t.href != null ? "page" : void 0,
            ...tab,
            ...dataAttrs(t.data),
            ...rawAttrs(t.attrs),
            onClick: t.onClick || (t.target != null ? go(t.target) : void 0)
          },
          iconNode(t.icon, "sm"),
          t.label,
          has(t.count) && /* @__PURE__ */ import_react7.default.createElement(CountBubble, { count: t.count })
        );
      })
    );
  }
  function TabPanel(p) {
    return /* @__PURE__ */ import_react7.default.createElement("div", { ...rootProps(p, ["id"]), id: p.id, role: "tabpanel", className: p.cls }, p.children);
  }
  function OptionCard(p) {
    const Tag = p.as || "button";
    return /* @__PURE__ */ import_react7.default.createElement(
      Tag,
      {
        ...rootProps(p, ["active", "as", "icon", "title", "hint", "select"]),
        className: cx("opt", p.active && "on", p.cls),
        role: p.select ? p.select === "check" ? "checkbox" : "radio" : p.role,
        "aria-checked": p.select ? String(!!p.active) : p["aria-checked"]
      },
      p.select ? /* @__PURE__ */ import_react7.default.createElement("span", { className: cx("radio", p.select === "check" && "box") }) : null,
      iconNode(p.icon),
      has(p.title) && /* @__PURE__ */ import_react7.default.createElement("span", { className: "olab" }, /* @__PURE__ */ import_react7.default.createElement("b", null, p.title), has(p.hint) && /* @__PURE__ */ import_react7.default.createElement("span", { className: "ohint" }, p.hint)),
      p.children
    );
  }
  function QuantityStepper(p) {
    const btn = (b = {}, icon) => /* @__PURE__ */ import_react7.default.createElement("button", { "data-a": b.action, "aria-label": b.label, disabled: b.disabled ? true : void 0, ...dataAttrs(b.data), onClick: b.onClick }, /* @__PURE__ */ import_react7.default.createElement(Icon, { name: icon, size: "sm" }));
    return /* @__PURE__ */ import_react7.default.createElement("div", { ...rootProps(p, ["value", "decrease", "increase", "minWidth"]), className: cx("qty", p.cls) }, btn(p.decrease, "minus"), /* @__PURE__ */ import_react7.default.createElement("b", { style: { minWidth: p.minWidth || 20, textAlign: "center" } }, p.value), btn(p.increase, "plus"));
  }

  // src/Person.jsx
  var import_react8 = __toESM(require_react_html());
  function Avatar(p) {
    const size = p.size || 40, tone = p.tone || 1;
    if (p.image) return /* @__PURE__ */ import_react8.default.createElement("img", { className: cx("av", p.cls), src: p.image, alt: "", style: { width: size, height: size } });
    const ini = String(p.name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return /* @__PURE__ */ import_react8.default.createElement("span", { className: cx("av", "t" + tone, p.cls), style: { width: size, height: size, fontSize: Math.max(11, Math.round(size * 0.38)) }, "aria-hidden": "true" }, safe(ini));
  }

  // src/ColorPicker.jsx
  var import_react9 = __toESM(require_react_html());
  function ColorSwatch(p) {
    if (!p || !p.hex) return EMPTY;
    return /* @__PURE__ */ import_react9.default.createElement("span", { className: cx("swc", p.cls), style: { background: p.hex } });
  }
  function ColorPicker(p) {
    const t = p.text || {}, k = p.listKey, isC = p.mode !== "size", c = p.custom;
    const chips = (p.selected || []).length ? /* @__PURE__ */ import_react9.default.createElement("div", { className: "wrap-row" }, p.selected.map((x, i) => /* @__PURE__ */ import_react9.default.createElement(Chip, { key: i, as: "span", active: true }, isC ? /* @__PURE__ */ import_react9.default.createElement(ColorSwatch, { hex: x.hex }) : EMPTY, x.label, /* @__PURE__ */ import_react9.default.createElement(
      IconButton,
      {
        icon: /* @__PURE__ */ import_react9.default.createElement(Icon, { name: "x", size: "sm" }),
        label: `${t.remove} ${x.label}`,
        action: p.removeAction,
        data: { k, v: i },
        style: { width: 22, height: 22 },
        onClick: p.onRemove ? () => p.onRemove(i) : void 0
      }
    )))) : EMPTY;
    const panel = c ? /* @__PURE__ */ import_react9.default.createElement(Card, { pad: true, layout: "col", cls: "varnew", style: { gap: 10 } }, /* @__PURE__ */ import_react9.default.createElement("b", null, t.newTitle), isC ? /* @__PURE__ */ import_react9.default.createElement("label", { className: "row", style: { gap: 10 } }, /* @__PURE__ */ import_react9.default.createElement(
      "input",
      {
        type: "color",
        className: "cpick",
        defaultValue: c.hex || "#888888",
        "data-c": p.hexAction,
        "aria-label": t.pick,
        onChange: p.onHex ? (e) => p.onHex(e.target.value) : void 0
      }
    ), /* @__PURE__ */ import_react9.default.createElement("span", { className: "muted sm" }, t.pickHint)) : EMPTY, /* @__PURE__ */ import_react9.default.createElement("div", { className: "grid2" }, /* @__PURE__ */ import_react9.default.createElement(
      TextField,
      {
        label: t.nameEn,
        dir: "ltr",
        defaultValue: c.en || "",
        data: { bind: p.bind + ".en" },
        placeholder: t.phEn,
        onChange: p.onName ? (e) => p.onName("en", e.target.value) : void 0
      }
    ), /* @__PURE__ */ import_react9.default.createElement(
      TextField,
      {
        label: t.nameAr,
        dir: "rtl",
        defaultValue: c.ar || "",
        data: { bind: p.bind + ".ar" },
        placeholder: t.phAr,
        onChange: p.onName ? (e) => p.onName("ar", e.target.value) : void 0
      }
    )), /* @__PURE__ */ import_react9.default.createElement("div", { className: "err", id: "varerr-" + k }), /* @__PURE__ */ import_react9.default.createElement("div", { className: "row", style: { gap: 8 } }, /* @__PURE__ */ import_react9.default.createElement("span", { className: "grow" }), /* @__PURE__ */ import_react9.default.createElement(Button, { variant: "ghost", size: "sm", action: p.cancelAction, data: { k }, label: t.cancel, onClick: p.onCancel }), /* @__PURE__ */ import_react9.default.createElement(Button, { variant: "primary", size: "sm", action: p.addAction, data: { k }, icon: "plus", label: t.addBtn, onClick: p.onAdd }))) : EMPTY;
    return /* @__PURE__ */ import_react9.default.createElement("div", { className: cx("field", p.cls) }, /* @__PURE__ */ import_react9.default.createElement("span", { className: "olab" }, t.label), /* @__PURE__ */ import_react9.default.createElement("span", { className: "ohint" }, t.hint), chips, /* @__PURE__ */ import_react9.default.createElement("select", { className: "inp", "data-c": p.selectAction, "data-k": k, "aria-label": t.add, onChange: p.onSelect ? (e) => p.onSelect(e.target.value) : void 0 }, p.options), panel);
  }
  var SizePicker = (p) => /* @__PURE__ */ import_react9.default.createElement(ColorPicker, { ...p, mode: "size" });

  // src/Feedback.jsx
  var import_react10 = __toESM(require_react_html());
  function Note(p) {
    return /* @__PURE__ */ import_react10.default.createElement("div", { ...rootProps(p, ["variant", "icon", "label"]), className: cx("pnote", p.variant, p.cls) }, iconNode(p.icon || (p.variant === "ok" ? "check" : "alert"), "sm"), /* @__PURE__ */ import_react10.default.createElement("span", null, p.label, p.children));
  }
  function EmptyState(p) {
    return /* @__PURE__ */ import_react10.default.createElement("div", { className: cx("empty", p.cls) }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "ico" }, /* @__PURE__ */ import_react10.default.createElement(Icon, { name: p.icon, size: "lg" })), /* @__PURE__ */ import_react10.default.createElement("h3", null, p.title), /* @__PURE__ */ import_react10.default.createElement("p", { className: "muted" }, p.text), p.action);
  }
  function Sheet(p) {
    const panel = /* @__PURE__ */ import_react10.default.createElement("div", { className: cx("sheet", p.cls), role: "dialog", "aria-modal": "true", "aria-label": p.label || p.title, onClick: p.onClose ? (e) => e.stopPropagation() : void 0 }, /* @__PURE__ */ import_react10.default.createElement("header", null, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "grow" }, p.title), /* @__PURE__ */ import_react10.default.createElement(IconButton, { icon: "x", label: p.closeLabel || "Close", action: "closeModal", onClick: p.onClose })), /* @__PURE__ */ import_react10.default.createElement("div", { className: "body" }, p.children), has(p.footer) && /* @__PURE__ */ import_react10.default.createElement("footer", null, p.footer));
    return p.overlay === false ? panel : /* @__PURE__ */ import_react10.default.createElement("div", { className: "overlay", "data-a": "closeModal", "data-self": "1", onClick: p.onClose }, panel);
  }
  function ConfirmDialog(p) {
    return /* @__PURE__ */ import_react10.default.createElement(
      Sheet,
      {
        overlay: p.overlay,
        cls: cx("confirm", p.cls),
        title: p.title,
        closeLabel: p.closeLabel,
        onClose: p.onCancel,
        footer: [
          /* @__PURE__ */ import_react10.default.createElement(Button, { key: "c", label: p.cancelLabel || "Cancel", action: p.cancelAction, onClick: p.onCancel }),
          /* @__PURE__ */ import_react10.default.createElement(Button, { key: "o", variant: p.danger ? "danger" : "primary", icon: p.icon, label: p.confirmLabel || "Confirm", action: p.confirmAction, onClick: p.onConfirm })
        ]
      },
      /* @__PURE__ */ import_react10.default.createElement("p", { className: "confirm-msg" }, p.message)
    );
  }
  function Toast(p) {
    const a = p.action;
    return /* @__PURE__ */ import_react10.default.createElement("div", { className: cx("toast", p.cls, a && "has-act"), role: "status" }, /* @__PURE__ */ import_react10.default.createElement(Icon, { name: p.icon || "check", size: "sm" }), /* @__PURE__ */ import_react10.default.createElement("span", null, p.message), a && /* @__PURE__ */ import_react10.default.createElement("button", { className: "toast-act", "data-a": a.action, ...dataAttrs(a.data), onClick: a.onClick }, a.label));
  }
  function Skeleton(p) {
    const shape = p.shape || "line";
    if (shape === "line" && p.lines > 1) {
      return /* @__PURE__ */ import_react10.default.createElement("div", { className: cx("skel-lines", p.cls), "aria-hidden": "true" }, Array.from({ length: p.lines }, (_, i) => /* @__PURE__ */ import_react10.default.createElement("span", { key: i, className: "skel line", style: { width: i === p.lines - 1 ? "62%" : "100%" } })));
    }
    const h = p.height != null ? p.height : shape === "circle" ? p.width : void 0;
    return /* @__PURE__ */ import_react10.default.createElement("span", { className: cx("skel", shape, p.cls), style: { width: p.width, height: h }, "aria-hidden": "true" });
  }

  // src/Filter.jsx
  var import_react11 = __toESM(require_react_html());
  function FilterBar(p) {
    const t = p.text || {}, k = p.listKey;
    const ev = (f) => f ? (e) => f(e.target.value) : void 0;
    return /* @__PURE__ */ import_react11.default.createElement("div", { ...rootProps(p, ["query", "onQuery", "placeholder", "range", "onRange", "ranges", "from", "to", "onFrom", "onTo", "text", "listKey"]), className: cx("fbar", p.cls) }, p.query != null && /* @__PURE__ */ import_react11.default.createElement("label", { className: "fsearch" }, /* @__PURE__ */ import_react11.default.createElement(Icon, { name: "search", size: "sm" }), /* @__PURE__ */ import_react11.default.createElement(
      "input",
      {
        className: "inp",
        type: "search",
        id: k ? "lfq-" + k : void 0,
        defaultValue: p.query,
        placeholder: p.placeholder,
        "aria-label": t.search || p.placeholder,
        "data-i": k ? "lfQ" : void 0,
        "data-k": k,
        onChange: ev(p.onQuery)
      }
    )), p.ranges && p.ranges.length > 0 && /* @__PURE__ */ import_react11.default.createElement(
      "select",
      {
        className: "inp frange",
        "aria-label": t.period,
        "data-c": k ? "lfR" : void 0,
        "data-k": k,
        onChange: ev(p.onRange),
        defaultValue: HTML ? void 0 : p.range
      },
      p.ranges.map((o) => /* @__PURE__ */ import_react11.default.createElement("option", { key: o.value, value: o.value, selected: HTML && String(o.value) === String(p.range) ? true : void 0 }, o.label))
    ), p.range === "custom" && /* @__PURE__ */ import_react11.default.createElement("span", { className: "fdates" }, /* @__PURE__ */ import_react11.default.createElement("input", { className: "inp", type: "date", defaultValue: p.from || "", max: p.to || void 0, "aria-label": t.from, "data-c": k ? "lfFrom" : void 0, "data-k": k, onChange: ev(p.onFrom) }), /* @__PURE__ */ import_react11.default.createElement("span", { className: "muted sm" }, "\u2013"), /* @__PURE__ */ import_react11.default.createElement("input", { className: "inp", type: "date", defaultValue: p.to || "", min: p.from || void 0, "aria-label": t.to, "data-c": k ? "lfTo" : void 0, "data-k": k, onChange: ev(p.onTo) })), has(p.children) && p.children);
  }
  return __toCommonJS(src_exports);
})();
